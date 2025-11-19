class City {
    constructor(name) {
      this.name = name;
      this.greenZones = [];
    }
  }

  class GreenZone {
    constructor(name) {
      this.name = name;
      this.subzones = [];
    }
  }

  class CityNetwork {
    constructor() {
      this.cities = [];
    }
  
    addCity(name) {
      this.cities.push(new City(name));
    }
  
    deleteCity(name) {
      this.cities = this.cities.filter(c => c.name !== name);
    }
  
    findCity(name) {
      return this.cities.find(c => c.name === name);
    }

    calculateHeight(zone) {
      if (!zone.subzones.length) return 1;
      return 1 + Math.max(...zone.subzones.map(z => this.calculateHeight(z)));
    }

    countZones(zone) {
      return 1 + zone.subzones.reduce((acc, sz) => acc + this.countZones(sz), 0);
    }

    getCityStats(name) {
      const city = this.findCity(name);
      if (!city) return null;
  
      let maxHeight = 0;
      let totalZones = 0;
  
      city.greenZones.forEach(zone => {
        maxHeight = Math.max(maxHeight, this.calculateHeight(zone));
        totalZones += this.countZones(zone);
      });
  
      return { maxHeight, totalZones };
    }
  }

  export default new CityNetwork();
  