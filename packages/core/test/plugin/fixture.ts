import { Agent } from "@mcode/core/agent"
import { App } from "@mcode/core/app"
import { Artifact } from "@mcode/core/artifact"
import { BlobStore } from "@mcode/core/blob-store"
import { AISDK } from "@mcode/core/aisdk"
import { Automation } from "@mcode/core/automation"
import { Command } from "@mcode/core/command"
import { Config } from "@mcode/core/config"
import { Credential } from "@mcode/core/credential"
import { Database } from "@mcode/core/database/database"
import { Environment } from "@mcode/core/environment/index"
import { FileAccess } from "@mcode/core/file-access"
import { Flag } from "@mcode/core/flag"
import { LayerNodePlatform } from "@mcode/util/effect/app-node-platform"
import { AppProcess } from "@mcode/util/process"
import { LayerNode } from "@mcode/util/effect/layer-node"
import { Bus } from "@mcode/core/bus"
import { FileSystem } from "@mcode/core/filesystem"
import { FSUtil } from "@mcode/util/fs-util"
import { Global } from "@mcode/util/global"
import { Form } from "@mcode/core/form"
import { Generate } from "@mcode/core/generate"
import { InstructionDiscovery } from "@mcode/core/instruction-discovery"
import { Identity } from "@mcode/core/identity"
import { Integration } from "@mcode/core/integration"
import { Job } from "@mcode/core/job"
import { KV } from "@mcode/core/kv"
import { Location } from "@mcode/core/location"
import { Machines } from "@mcode/core/machine/machines"
import { Mcp } from "@mcode/core/mcp/index"
import { Model } from "@mcode/core/model"
import { ModelsDev } from "@mcode/core/models-dev"
import { Npm } from "@mcode/util/npm"
import { Plugin } from "@mcode/core/plugin"
import { PluginHooks } from "@mcode/core/plugin/hooks"
import { Provider } from "@mcode/core/provider"
import { PushList } from "@mcode/core/push/list"
import { PushSender } from "@mcode/core/push/sender"
import { Session } from "@mcode/core/session"
import { SessionInbox } from "@mcode/core/session/inbox"
import { SessionRunnerModel } from "@mcode/core/session/runner/model"
import { SharedCache } from "@mcode/core/shared-cache"
import { InstructionEntry } from "@mcode/core/session/instruction-entry"
import { PersistentPty } from "@mcode/core/persistent-pty"
import { LocationServiceMap } from "@mcode/core/location-service-map"
import { AppNodeBuilder } from "@mcode/core/effect/app-node-builder"
import { Permission } from "@mcode/core/permission"
import { Reference } from "@mcode/core/reference"
import { Rpc } from "@mcode/core/rpc"
import { Skill } from "@mcode/core/skill"
import { SkillDiscovery } from "@mcode/core/skill/discovery"
import { Watcher } from "@mcode/core/filesystem/watcher"
import { Tool } from "@mcode/core/tool"
import { Vcs } from "@mcode/core/vcs"
import { VideoGeneration } from "@mcode/core/video-generation"
import { WebSearch } from "@mcode/core/websearch"
import { Worktree } from "@mcode/core/worktree"
import { WorktreeStrategies } from "@mcode/core/worktree/strategies"
import { Effect, Layer } from "effect"
import { tempLocationLayer } from "../fixture/location"
import { emptyMcpLayer } from "../fixture/mcp"
import { offlineModels } from "../fixture/models"

const npmLayer = Layer.succeed(
  Npm.Service,
  Npm.Service.of({
    add: (name) => Effect.succeed({ directory: "", name }),
    resolve: (name) => Effect.succeed({ directory: "", name }),
    check: () => Effect.succeed(false),
    update: (name) => Effect.succeed({ directory: "", name }),
    follows: () => Effect.succeed(false),
    reject: () => Effect.succeed(false),
    which: () => Effect.undefined,
  }),
)

const generateLayer = Layer.succeed(
  Generate.Service,
  Generate.Service.of({
    text: () => Effect.succeed(""),
    speech: () => Effect.die("unused"),
    image: () => Effect.die("unused"),
    decisions: () => Effect.die("unused"),
    transcription: () => Effect.die("unused"),
    video: {
      start: () => Effect.die("unused"),
      status: () => Effect.die("unused"),
      result: () => Effect.die("unused"),
      cancel: () => Effect.die("unused"),
    },
  }),
)

const configLayer = Config.testLayer()

const permissionLayer = Layer.succeed(
  Permission.Service,
  Permission.Service.of({
    close: Effect.void,
    ask: (input) => Effect.succeed({ id: input.id ?? Permission.ID.create(), effect: "ask" }),
    assert: () => Effect.void,
    assertNotDenied: () => Effect.void,
    allows: () => Effect.succeed(false),
    reply: () => Effect.void,
    get: () => Effect.succeed(undefined),
    forSession: () => Effect.succeed([]),
    list: () => Effect.succeed([]),
    nested: () => Effect.void,
  }),
)

export const makePluginTestLayer = (
  permission = permissionLayer,
  generate = generateLayer,
  replacements: LayerNode.Replacements = [],
) =>
  AppNodeBuilder.build(
    LayerNode.group([
      App.node,
      AppProcess.node,
      FileSystem.node,
      FSUtil.node,
      Location.node,
      Npm.node,
      Credential.node,
      Config.node,
      Flag.node,
      Database.node,
      Environment.node,
      FileAccess.node,
      Global.node,
      Bus.node,
      Form.node,
      Generate.node,
      LayerNodePlatform.httpClient,
      Plugin.node,
      Agent.node,
      Artifact.node,
      AISDK.node,
      Automation.node,
      BlobStore.node,
      Provider.node,
      Model.node,
      ModelsDev.node,
      Command.node,
      InstructionDiscovery.node,
      Identity.node,
      Integration.node,
      Job.node,
      KV.node,
      Machines.node,
      Mcp.node,
      SessionInbox.node,
      Session.node,
      SessionRunnerModel.node,
      SharedCache.node,
      InstructionEntry.node,
      PersistentPty.node,
      LocationServiceMap.node,
      Permission.node,
      PluginHooks.node,
      PushList.node,
      PushSender.node,
      Reference.node,
      Rpc.node,
      Skill.node,
      SkillDiscovery.node,
      Tool.node,
      Vcs.node,
      VideoGeneration.node,
      Watcher.node,
      WebSearch.node,
      Worktree.node,
      WorktreeStrategies.node,
    ]),
    [
      Location.node.replace(tempLocationLayer),
      Npm.node.replace(npmLayer),
      Config.node.replace(configLayer),
      Mcp.node.replace(emptyMcpLayer),
      Generate.node.replace(generate),
      Permission.node.replace(permission),
      offlineModels,
      ...replacements,
    ],
  ).pipe(Layer.provideMerge(configLayer))

export const PluginTestLayer = makePluginTestLayer()
