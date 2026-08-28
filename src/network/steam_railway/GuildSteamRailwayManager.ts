/**
 * GuildSteamRailwayManager.ts
 * Realm-Wide Steam Railway Networks, Ore Freight Logistics, and Automated Revenue.
 */

export interface RailwayRoute {
  routeId: string;
  sourceStation: string;
  destStation: string;
  oreCargoTons: number;
  isTrainEnRoute: boolean;
  revenueGoldPerTrip: number;
}

export class GuildSteamRailwayManager {
  public routes = new Map<string, RailwayRoute>();
  public totalRailwayProfitsGold: number = 0;

  constructor() {
    this.routes.set('route_iron_forge', {
      routeId: 'route_iron_forge',
      sourceStation: 'Iron Deep Quarry',
      destStation: 'High Capital Foundry',
      oreCargoTons: 50,
      isTrainEnRoute: false,
      revenueGoldPerTrip: 800
    });
  }

  public dispatchTrain(routeId: string): boolean {
    const route = this.routes.get(routeId);
    if (!route || route.isTrainEnRoute) return false;

    route.isTrainEnRoute = true;
    return true;
  }

  public completeTrainArrival(routeId: string): number {
    const route = this.routes.get(routeId);
    if (!route || !route.isTrainEnRoute) return 0;

    route.isTrainEnRoute = false;
    this.totalRailwayProfitsGold += route.revenueGoldPerTrip;
    return route.revenueGoldPerTrip;
  }
}
