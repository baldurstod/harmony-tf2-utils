// TODO: move this to https://github.com/baldurstod/loadout

export type Tf2ItemId = number;

const legacyWarpaints = new Map<Tf2ItemId, Tf2ItemId>();

export function setLegacyWarpaint(oldId: Tf2ItemId, newId: Tf2ItemId) {
	legacyWarpaints.set(oldId, newId);
}

export function getLegacyWarpaint(id: Tf2ItemId): Tf2ItemId {
	return legacyWarpaints.get(id) ?? id;
}
