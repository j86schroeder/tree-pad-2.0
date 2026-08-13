import { ContextualMenuItemType, IContextualMenuItem } from '@fluentui/react';
import { MenucontextActionType } from '../MenuContext/MenuContext.tsx';

export const getNodeItemContextMenu = (
  onContextEvent: (type: MenucontextActionType, data?: any) => void,
  hasChild: boolean,
): IContextualMenuItem[] => {
  const menuItems: IContextualMenuItem[] = [
    {
      key: 'newItem',
      text: 'Insert',
      iconProps: {
        iconName: 'insert',
      },
      onClick: () => {
        onContextEvent &&
          onContextEvent(MenucontextActionType.New, {
            isChild: true,
            atTop: false,
          });
      },
      subMenuProps: {
        items: [
          ...(hasChild
            ? [
                {
                  key: 'insertChildAtTop',
                  text: 'Child node at top',
                  iconProps: {
                    iconName: 'InsertRowsAbove',
                  },
                  onClick: () => {
                    onContextEvent &&
                      onContextEvent(MenucontextActionType.New, {
                        isChild: true,
                        atTop: true,
                      });
                  },
                },
                {
                  key: 'insertChildAtBottom',
                  text: 'Child node at bottom',
                  iconProps: {
                    iconName: 'InsertRowsBelow',
                  },
                  onClick: () => {
                    onContextEvent &&
                      onContextEvent(MenucontextActionType.New, {
                        isChild: true,
                        atTop: false,
                      });
                  },
                },
              ]
            : [
                {
                  key: 'insertChildAtTop',
                  text: 'Child node',
                  iconProps: {
                    iconName: 'InsertRowsAbove',
                  },
                  onClick: () => {
                    onContextEvent &&
                      onContextEvent(MenucontextActionType.New, {
                        isChild: true,
                        atTop: true,
                      });
                  },
                },
              ]),
          ...[
            {
              key: 'insert_divider',
              itemType: ContextualMenuItemType.Divider,
            },
            {
              key: 'insertNodeAtAbove',
              text: 'Node above',
              iconProps: {
                iconName: 'InsertRowsAbove',
              },
              onClick: () => {
                onContextEvent &&
                  onContextEvent(MenucontextActionType.New, {
                    isChild: false,
                    atTop: true,
                  });
              },
            },
            {
              key: 'insertNodeAtBelow',
              text: 'Node below',
              iconProps: {
                iconName: 'InsertRowsBelow',
              },
              onClick: () => {
                onContextEvent &&
                  onContextEvent(MenucontextActionType.New, {
                    isChild: false,
                    atTop: false,
                  });
              },
            },
          ],
        ],
      },
    },
    {
      key: 'divider_1',
      itemType: ContextualMenuItemType.Divider,
    },
    {
      key: 'rename',
      text: 'Rename',
      iconProps: {
        iconName: 'rename',
      },
      onClick: () => {
        onContextEvent && onContextEvent(MenucontextActionType.Rename);
      },
    },
    {
      key: 'delete',
      text: 'Delete',
      iconProps: {
        iconName: 'delete',
      },
      onClick: () => {
        onContextEvent && onContextEvent(MenucontextActionType.Delete);
      },
    },
    {
      key: 'copy',
      text: 'Duplicate',
      iconProps: {
        iconName: 'copy',
      },
      onClick: () => {
        onContextEvent && onContextEvent(MenucontextActionType.Copy);
      },
    },
  ];
  return menuItems;
};

export const getNodeTreeContextMenu = (
  onContextEvent: (type: MenucontextActionType, data?: any) => void,
  hasNodes: boolean,
): IContextualMenuItem[] => {
  const menuItems: IContextualMenuItem[] = [
    {
      ...{
        key: 'newItem',
        text: 'New node',
        iconProps: {
          iconName: 'insert',
        },
        onClick: () => {
          onContextEvent &&
            onContextEvent(MenucontextActionType.New, {
              isChild: true,
              atTop: false,
            });
        },
      },
      ...(hasNodes
        ? {
            subMenuProps: {
              items: [
                {
                  key: 'insertNodeAtAbove',
                  text: 'Node above',
                  iconProps: {
                    iconName: 'InsertRowsAbove',
                  },
                  onClick: () => {
                    onContextEvent &&
                      onContextEvent(MenucontextActionType.New, {
                        isChild: false,
                        atTop: true,
                      });
                  },
                },
                {
                  key: 'insertNodeAtBelow',
                  text: 'Node below',
                  iconProps: {
                    iconName: 'InsertRowsBelow',
                  },
                  onClick: () => {
                    onContextEvent &&
                      onContextEvent(MenucontextActionType.New, {
                        isChild: false,
                        atTop: false,
                      });
                  },
                },
              ],
            },
          }
        : {}),
    },
  ];
  return menuItems;
};
