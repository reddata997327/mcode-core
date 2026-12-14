// TODO: Keep additional network capabilities inside Schema and Protocol as the client grows; /effect must never import
// Core or Server. Preserve these datatype exports so internal model reorganizations do not require caller migrations.
import type { Effect } from "effect"
import type { OpenCode } from "./client.js"

export * from "./generated/index"
export { OpenCode } from "./client.js"
export type {
  AgentApi,
  AppApi,
  CommandApi,
  ConfigApi,
  EventApi,
  IntegrationApi,
  ModelApi,
  PluginApi,
  ProviderApi,
  ReferenceApi,
  RpcApi,
  RpcClient,
  WebSearchApi,
  SessionApi,
  SkillApi,
} from "./api.js"
export { Agent } from "@mcode/schema/agent"
export { Command } from "@mcode/schema/command"
export { Config } from "@mcode/schema/config"
export { Credential } from "@mcode/schema/credential"
export { Event } from "@mcode/schema/event"
export { EventLog } from "@mcode/schema/event-log"
export { FileSystem } from "@mcode/schema/filesystem"
export { Form } from "@mcode/schema/form"
export { Integration } from "@mcode/schema/integration"
export { Location } from "@mcode/schema/location"
export { Model } from "@mcode/schema/model"
export { Permission } from "@mcode/schema/permission"
export { PermissionSaved } from "@mcode/schema/permission-saved"
export { Project } from "@mcode/schema/project"
export { Worktree } from "@mcode/schema/worktree"
export { Vcs } from "@mcode/schema/vcs"
export { Provider } from "@mcode/schema/provider"
export { Pty } from "@mcode/schema/pty"
export { Question } from "@mcode/schema/question"
export { Reference } from "@mcode/schema/reference"
export { WebSearch } from "@mcode/schema/websearch"
export { AbsolutePath, RelativePath } from "@mcode/schema/schema"
export { Session } from "@mcode/schema/session"
export { SessionInbox } from "@mcode/schema/session-inbox"
export { SessionMessage } from "@mcode/schema/session-message"
export { Skill } from "@mcode/schema/skill"
export { Prompt } from "@mcode/schema/prompt"
export { PromptInput } from "@mcode/schema/prompt-input"
export type { OpenCodeEvent } from "@mcode/protocol/groups/event"
export type OpenCodeClient = Effect.Success<ReturnType<typeof OpenCode.make>>
