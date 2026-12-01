import { Activity, useState } from "react";
import { SOCIAL_LINKS } from "@/data/mail";
import { EmailTab, LinkTab } from "./Tabs";
import SideBar from "../../ui/SideBar";

const MailApp = () => {
  const [activeTab, setActiveTab] = useState("email");

  const isLinkTab: boolean =
    activeTab === "github" ||
    activeTab === "website" ||
    activeTab === "linkedin" ||
    activeTab === "codepen" ||
    activeTab === "instagram" ||
    activeTab === "telegram";

  return (
    <div className="flex h-full window-backdrop">
      {/* sidebar */}
      <SideBar
        list={SOCIAL_LINKS}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* main content */}
      <div className="flex-1">
        <Activity mode={activeTab === "email" ? "visible" : "hidden"}>
          <EmailTab />
        </Activity>

        <Activity mode={isLinkTab ? "visible" : "hidden"}>
          <LinkTab tab={activeTab} />
        </Activity>
      </div>
    </div>
  );
};

export default MailApp;
