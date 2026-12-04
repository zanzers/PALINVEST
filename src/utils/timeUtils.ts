import { SCHEDULE_TIME_ZONE } from "@/config/publishing";

export const formatDate = (iso: string) => 
    new Date(iso).toLocaleDateString("en-PH", {
        timeZone: SCHEDULE_TIME_ZONE,
        month: "short",
        day: "numeric",
        year: "numeric"
    });



    