// TODO: move this to https://github.com/baldurstod/loadout

export type Tf2ItemId = string | number/*TODO: turn into number once we get rid of legacy workshop Ids, starting with w*/;

const legacyWarpaints = new Map<Tf2ItemId, Tf2ItemId>();

export function setLegacyWarpaint(oldId: Tf2ItemId, newId: string/*todo: turn into number and add style right now newId is under the form "194~0" */) {
	legacyWarpaints.set(oldId, newId.replace(/\~\d+/, ''));
}

export function getLegacyWarpaint(id: Tf2ItemId): Tf2ItemId {
	return legacyWarpaints.get(id) ?? id;
}
