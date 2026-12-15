import Java from "frida-java-bridge";

import { ObsidianLayout, add, CENTER } from "frida-java-menu";

import { MenuUI } from "../MenuUI";
import { ModuleManager } from "../../core/ModuleManager";
import { PlayerModule } from "../../modules/Player";
import { UnityUtils } from "../../utils/UnityUtils";

export class InfoTab {
    /** Reads on the Unity main thread, then opens the dialog on the Java UI thread. */
    private static show(title: string, getter: () => string) {
        UnityUtils.runInMain(() => {
            let text: string;
            try {
                text = getter();
            } catch (e) {
                text = `Error: ${e}`;
            }
            Java.scheduleOnMainThread(() => {
                try {
                    MenuUI.layout.dialog(title, text);
                } catch (e) {
                    // ignore
                }
            });
        }).catch(() => {});
    }

    static draw(layout: ObsidianLayout) {
        const header = layout.textView("<b>--- Info ---</b>");
        header.gravity = CENTER;
        add(header);

        add(
            layout.button("Players + Roles", () => {
                InfoTab.show("Players + Roles", () => ModuleManager.get(PlayerModule)?.playersInfo() ?? "n/a");
            })
        );

        add(
            layout.button("Per-Player Tasks", () => {
                InfoTab.show("Per-Player Tasks", () => ModuleManager.get(PlayerModule)?.tasksInfo() ?? "n/a");
            })
        );

        add(
            layout.button("Dead Players / Bodies", () => {
                InfoTab.show("Dead Players", () => ModuleManager.get(PlayerModule)?.deadInfo() ?? "n/a");
            })
        );

        add(
            layout.button("Kill Feed", () => {
                InfoTab.show("Kill Feed", () => ModuleManager.get(PlayerModule)?.killFeedInfo() ?? "n/a");
            })
        );
    }
}
