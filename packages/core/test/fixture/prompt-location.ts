import type { FileSystem } from "@mcode/core/filesystem"
import { Bus } from "@mcode/core/bus"
import { Image } from "@mcode/core/image"
import { LocationServiceMap } from "@mcode/core/location-service-map"
import { makeLocationServiceMap } from "./location-service-map"
import type { LocationServices } from "@mcode/core/location-services"
import { Plugin } from "@mcode/core/plugin"
import { PluginHooks } from "@mcode/core/plugin/hooks"
import { Skill } from "@mcode/core/skill"
import type { Location } from "@mcode/schema/location"
import { makeGlobalNode } from "@mcode/util/effect/app-node"
import { LayerNode } from "@mcode/util/effect/layer-node"
import { Effect, Layer } from "effect"

// Plain-prompt unit fixtures use virtual directories.
export const promptLocationNode = makeGlobalNode({
  service: LocationServiceMap.Service,
  layer: Layer.effect(
    LocationServiceMap.Service,
    Effect.gen(function* () {
      const bus = yield* Bus.Service
      return yield* makeLocationServiceMap(
        (_ref: Location.Ref) =>
          LayerNode.compile(LayerNode.group([PluginHooks.node, Image.node, Skill.node, Plugin.node]), {
            replacements: [
              Bus.node.replace(Layer.succeed(Bus.Service, bus)),
              Plugin.node.replace(Layer.mock(Plugin.Service, { awaitActivation: Effect.void })),
            ],
          }) as unknown as Layer.Layer<LocationServices, FileSystem.DirectoryNotFoundError>,
      )
    }),
  ),
  deps: [Bus.node],
})
