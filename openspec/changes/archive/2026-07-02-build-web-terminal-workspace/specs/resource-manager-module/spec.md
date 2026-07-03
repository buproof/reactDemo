## ADDED Requirements

### Requirement: Resource manager displays a file tree
The resource manager module SHALL display a hierarchical file tree representing directories and files.

#### Scenario: View resource manager
- **WHEN** the user opens the resource manager module
- **THEN** a file tree with directories and files is visible

### Requirement: Resource manager supports creating new files
The resource manager module SHALL provide an action to create a new file within the selected directory.

#### Scenario: Create new file
- **WHEN** the user clicks the new file action and provides a file name
- **THEN** the new file appears in the file tree under the selected directory

### Requirement: Resource manager supports creating new folders
The resource manager module SHALL provide an action to create a new folder within the selected directory.

#### Scenario: Create new folder
- **WHEN** the user clicks the new folder action and provides a folder name
- **THEN** the new folder appears in the file tree under the selected directory

### Requirement: Resource manager supports opening files
The resource manager module SHALL open a file when the user clicks a file node in the tree.

#### Scenario: Open file
- **WHEN** the user clicks a file node
- **THEN** the file is opened and the file viewer module displays the file content

### Requirement: Resource manager expands and collapses directories
The resource manager module SHALL allow the user to expand and collapse directory nodes in the file tree.

#### Scenario: Toggle directory
- **WHEN** the user clicks a directory node
- **THEN** the directory toggles between expanded and collapsed states, showing or hiding its children
