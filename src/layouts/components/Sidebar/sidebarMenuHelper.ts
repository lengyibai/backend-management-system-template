/** Keep full chain when a submenu is opened. */
export const resolveOpenedMenuIndexesOnOpen = (indexPath: string[]) => {
  return [...indexPath];
};

/** Keep parent chain only when a submenu is closed. */
export const resolveOpenedMenuIndexesOnClose = (indexPath: string[]) => {
  return indexPath.slice(0, -1);
};

/** Compute menu indexes that should be closed in element-plus internal state. */
export const resolveMenuIndexesToClose = (currentOpenedMenuIndexList: string[], nextOpenedMenuIndexList: string[]) => {
  return currentOpenedMenuIndexList.filter((menuIndex) => !nextOpenedMenuIndexList.includes(menuIndex));
};
