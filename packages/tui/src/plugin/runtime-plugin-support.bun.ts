import { ensurePluginRuntime, provides } from "@mcode/plugin/runtime"
import { Plugin, PluginContextProvider, usePlugin } from "@mcode/plugin/tui"
import { ensureRuntimePluginSupport } from "@opentui/solid/runtime-plugin-support/configure"

ensurePluginRuntime()
ensureRuntimePluginSupport({
  additional: {
    "@mcode/plugin/tui": { Plugin, PluginContextProvider, usePlugin },
  },
  preserve: provides,
})
