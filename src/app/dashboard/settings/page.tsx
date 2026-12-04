import { DesktopRedirect } from "@/components/settings/DesktopRedirect";
import { SettingsMenu } from "@/components/settings/SettingMenu";

import { settingsNav } from "@/config/settingsNav";

export default function Page() {
  const first = settingsNav.find((item) => item.ready);

  return (
    <>
      <SettingsMenu />
      {first && <DesktopRedirect href={first.href} />}
    </>
  );
}