param(
    [Parameter(Mandatory = $true)]
    [int]$PR
)

$ErrorActionPreference = "Stop"

function Stop-Resume {
    param([string]$Message)

    Write-Host "`n$Message" -ForegroundColor Red
    exit 1
}

function Invoke-GitHub {
    param(
        [string]$Name,
        [scriptblock]$Command
    )

    Write-Host "`n$Name..." -ForegroundColor Cyan
    & $Command

    if ($LASTEXITCODE -ne 0) {
        Stop-Resume "$Name failed. Fix the issue and run resume-ship $PR again."
    }
}

# --------------------------------------------------
# Step 1: Verify repository
# --------------------------------------------------

git rev-parse --is-inside-work-tree | Out-Null

if ($LASTEXITCODE -ne 0) {
    Stop-Resume "Not inside a Git repository."
}

# --------------------------------------------------
# Step 2: Retrieve PR information
# --------------------------------------------------

Write-Host "`nChecking PR #$PR..." -ForegroundColor Cyan

$prData = gh pr view $PR --json state,headRefName,baseRefName,mergeStateStatus,mergeable,url,isDraft

if ($LASTEXITCODE -ne 0) {
    Stop-Resume "Could not retrieve PR #$PR."
}

$prInfo = $prData | ConvertFrom-Json

if ($prInfo.state -eq "MERGED") {
    Write-Host "`nPR #$PR is already merged." -ForegroundColor Green
}
elseif ($prInfo.state -ne "OPEN") {
    Stop-Resume "PR #$PR is not open. Current state: $($prInfo.state)"
}
else {

    if ($prInfo.baseRefName -ne "main") {
        Stop-Resume "PR #$PR does not target main."
    }

    if ($prInfo.isDraft) {
        Stop-Resume "PR #$PR is still a draft. Mark it ready before resuming."
    }

    # --------------------------------------------------
    # Step 3: Check merge conflicts
    # --------------------------------------------------

    Write-Host "`nChecking merge conflicts..." -ForegroundColor Cyan

    if ($prInfo.mergeable -eq "CONFLICTING" -or
        $prInfo.mergeStateStatus -eq "DIRTY") {

        Write-Host "`nMerge conflicts detected." -ForegroundColor Red

        Write-Host "`nResolve them locally using:" -ForegroundColor Yellow
        Write-Host "gh pr checkout $PR"
        Write-Host "git fetch origin"
        Write-Host "git merge origin/main"

        Write-Host "`nAfter resolving conflicts:" -ForegroundColor Yellow
        Write-Host "git add ."
        Write-Host 'git commit -m "fix: resolve merge conflicts"'
        Write-Host "git push"

        Write-Host "`nThen run:" -ForegroundColor Cyan
        Write-Host "resume-ship $PR"

        exit 0
    }

    if ($prInfo.mergeable -eq "UNKNOWN") {
        Write-Host "`nGitHub is still calculating mergeability." -ForegroundColor Yellow
        Write-Host "Wait a moment, then run resume-ship $PR again."
        exit 0
    }

    # --------------------------------------------------
    # Step 4: Monitor CI
    # --------------------------------------------------

    Write-Host "`nChecking CI..." -ForegroundColor Cyan

    gh pr checks $PR --watch

    if ($LASTEXITCODE -ne 0) {
        Write-Host "`nCI checks have not passed." -ForegroundColor Yellow
        Write-Host "Review failed checks, fix the issues, and push your changes."
        Write-Host "Then run resume-ship $PR again."
        exit 1
    }

    Write-Host "`nAll CI checks passed." -ForegroundColor Green

    # --------------------------------------------------
    # Step 5: Enable auto-merge
    # --------------------------------------------------

    Write-Host "`nEnabling automatic merge..." -ForegroundColor Cyan

    gh pr merge $PR --auto --squash --delete-branch

    if ($LASTEXITCODE -ne 0) {
        Stop-Resume "Could not enable auto-merge. Check repository merge settings and PR status."
    }

    Write-Host "`nAuto-merge enabled." -ForegroundColor Green
}

# --------------------------------------------------
# Step 6: Wait for merge
# --------------------------------------------------

Write-Host "`nWaiting for GitHub to complete the merge..." -ForegroundColor Cyan

$merged = $false

for ($i = 0; $i -lt 120; $i++) {

    $state = gh pr view $PR --json state --jq ".state"

    if ($LASTEXITCODE -ne 0) {
        Stop-Resume "Could not retrieve PR state."
    }

    if ($state -eq "MERGED") {
        $merged = $true
        break
    }

    if ($state -eq "CLOSED") {
        Stop-Resume "PR was closed without being merged."
    }

    Start-Sleep -Seconds 5
}

if (-not $merged) {
    Write-Host "`nPR is still open or awaiting merge." -ForegroundColor Yellow
    Write-Host "Your branch and PR are preserved."
    Write-Host "Run resume-ship $PR again later."
    exit 0
}

Write-Host "`nPR #$PR successfully merged!" -ForegroundColor Green

# --------------------------------------------------
# Step 7: Update local main
# --------------------------------------------------

$currentBranch = git branch --show-current

if ($currentBranch -ne "main") {

    $status = git status --porcelain

    if ($status) {
        Stop-Resume "PR merged, but your working tree has uncommitted changes. Preserve them before switching to main."
    }

    Invoke-GitHub "Switching to main" {
        git switch main
    }
}

Invoke-GitHub "Fetching latest changes" {
    git fetch origin
}

Invoke-GitHub "Updating main" {
    git pull --ff-only origin main
}

Write-Host "`nShipping workflow completed!" -ForegroundColor Green
Write-Host "PR: $($prInfo.url)" -ForegroundColor Cyan
Write-Host "Current branch: $(git branch --show-current)" -ForegroundColor Cyan
