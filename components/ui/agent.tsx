// Only re-exports, so older imports keep working. Each component installs from its own file.
export { Dropzone, type DropzoneProps } from "./dropzone";
export { PermissionCard, type PermissionAction, type PermissionCardProps } from "./permission-card";
export { QuestionCard, type QuestionCardProps, type QuestionOption } from "./question-card";
export { ToolCall, type ToolCallProps } from "./tool-call";
