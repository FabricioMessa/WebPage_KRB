import type { TowerEntry } from "../types/almanac";

export const TOWERS: TowerEntry[] = [
  {
    "id": "archer",
    "baseName": "Torre de Arqueros",
    "rarity": "common",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "ranged",
    "levels": [
      {
        "level": 1,
        "name": "Torre de Arqueros Nivel 1",
        "image": "/assets/towers/archer/tier-1.webp",
        "cost": 70,
        "atkSpeed": 0.7,
        "minDmg": 50,
        "maxDmg": 70,
        "damageType": "Físico",
        "range": 160
      },
      {
        "level": 2,
        "name": "Torre de Arqueros Nivel 2",
        "image": "/assets/towers/archer/tier-2.webp",
        "cost": 160,
        "atkSpeed": 0.7,
        "minDmg": 120,
        "maxDmg": 140,
        "damageType": "Físico",
        "range": 170
      },
      {
        "level": 3,
        "name": "Torre de Arqueros Nivel 3",
        "image": "/assets/towers/archer/tier-3.webp",
        "cost": 220,
        "atkSpeed": 0.5,
        "minDmg": 120,
        "maxDmg": 140,
        "damageType": "Físico",
        "range": 170
      }
    ],
    "skills": [
      {
        "id": "bleeding-arrows",
        "name": "Flechas Sangrantes",
        "kind": "skill",
        "icon": "/assets/towers/archer/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValuesByTier": ["10%", "15%", "20%"]
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "3s"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DPS mín",
            "baseValuesByTier": [33.3333333, 66.6666667, 76.6666667],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DPS máx",
            "baseValuesByTier": [33.3333333, 66.6666667, 76.6666667],
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "arrow-barrage",
        "name": "Descarga de Flechas",
        "kind": "skill",
        "icon": "/assets/towers/archer/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "160"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "11s"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValue": 500,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValue": 600,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          }
        ]
      },
      {
        "id": "charged-shot",
        "name": "Disparos Cargados",
        "kind": "skill",
        "icon": "/assets/towers/archer/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "130"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "19s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "2"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Min",
            "baseValue": 360,
            "curve": "vitality10"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValue": 440,
            "curve": "vitality10"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          }
        ]
      }
    ]
  },
  {
    "id": "mage",
    "baseName": "Torre de Mago",
    "rarity": "common",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "magic",
    "levels": [
      {
        "level": 1,
        "name": "Torre de Mago Nivel 1",
        "image": "/assets/towers/mage/tier-1.webp",
        "cost": 70,
        "atkSpeed": 1.6,
        "minDmg": 130,
        "maxDmg": 160,
        "damageType": "Mágico",
        "range": 150
      },
      {
        "level": 2,
        "name": "Torre de Mago Nivel 2",
        "image": "/assets/towers/mage/tier-2.webp",
        "cost": 150,
        "atkSpeed": 1.6,
        "minDmg": 280,
        "maxDmg": 330,
        "damageType": "Mágico",
        "range": 155
      },
      {
        "level": 3,
        "name": "Torre de Mago Nivel 3",
        "image": "/assets/towers/mage/tier-3.webp",
        "cost": 230,
        "atkSpeed": 1.6,
        "minDmg": 410,
        "maxDmg": 500,
        "damageType": "Mágico",
        "range": 160
      }
    ],
    "skills": [
      {
        "id": "chain-lightning",
        "name": "Rayo Encadenado",
        "kind": "skill",
        "icon": "/assets/towers/mage/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Min",
            "baseValuesByTier": [39, 98, 164],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValuesByTier": [48, 115.5, 200],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "2"
          }
        ]
      },
      {
        "id": "spell-barrage",
        "name": "Descarga de Hechizos",
        "kind": "skill",
        "icon": "/assets/towers/mage/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "250"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "16s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "8"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Min",
            "baseValue": 350,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValue": 400,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Mágico"
          }
        ]
      },
      {
        "id": "enchantment",
        "name": "Encantamiento",
        "kind": "skill",
        "icon": "/assets/towers/mage/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "170"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "18s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "2"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "baseValue": 8.4,
            "linearStep": 0.2,
            "decimals": 1,
            "suffix": "s"
          }
        ]
      }
    ]
  },
  {
    "id": "artillery",
    "baseName": "Artillería Enana",
    "rarity": "common",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "artillery",
    "levels": [
      {
        "level": 1,
        "name": "Artillería Enana Nivel 1",
        "image": "/assets/towers/artillery/tier-1.webp",
        "cost": 85,
        "atkSpeed": 3.2,
        "minDmg": 100,
        "isAreaDamage": true,
        "maxDmg": 200,
        "damageType": "Artillería",
        "range": 155
      },
      {
        "level": 2,
        "name": "Artillería Enana Nivel 2",
        "image": "/assets/towers/artillery/tier-2.webp",
        "cost": 160,
        "atkSpeed": 3.2,
        "minDmg": 210,
        "isAreaDamage": true,
        "maxDmg": 310,
        "damageType": "Artillería",
        "range": 165
      },
      {
        "level": 3,
        "name": "Artillería Enana Nivel 3",
        "image": "/assets/towers/artillery/tier-3.webp",
        "cost": 240,
        "atkSpeed": 3.2,
        "minDmg": 320,
        "isAreaDamage": true,
        "maxDmg": 420,
        "damageType": "Artillería",
        "range": 175
      }
    ],
    "skills": [
      {
        "id": "cluster-bomb",
        "name": "Grupo",
        "kind": "skill",
        "icon": "/assets/towers/artillery/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValuesByTier": ["20%", "30%", "40%"]
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValuesByTier": [60, 150, 300],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValuesByTier": [120, 250, 350],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Artillería"
          }
        ]
      },
      {
        "id": "missile-launcher",
        "name": "Lanzador de misiles",
        "kind": "skill",
        "icon": "/assets/towers/artillery/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "165"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "13s"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValue": 750,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValue": 800,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Artillería"
          }
        ]
      },
      {
        "id": "tar-missile",
        "name": "Misil T.A.R",
        "kind": "skill",
        "icon": "/assets/towers/artillery/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "200"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "18s"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValue": 550,
            "curve": "vitality10"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValue": 650,
            "curve": "vitality10"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Artillería"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "5.4s"
          }
        ]
      }
    ]
  },
  {
    "id": "barbarians",
    "baseName": "Taverna Bárbara",
    "rarity": "common",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "barrack",
    "levels": [
      {
        "level": 1,
        "name": "Taverna Bárbara Nivel 1",
        "image": "/assets/towers/barbarians/tier-1.webp",
        "cost": 75,
        "unitCount": 2,
        "health": 950,
        "armor": "0",
        "meleeSpeed": 1.1,
        "meleeMinDmg": 170,
        "meleeMaxDmg": 200
      },
      {
        "level": 2,
        "name": "Taverna Bárbara Nivel 2",
        "image": "/assets/towers/barbarians/tier-2.webp",
        "cost": 155,
        "unitCount": 2,
        "health": 1450,
        "armor": "0",
        "meleeSpeed": 1.1,
        "meleeMinDmg": 270,
        "meleeMaxDmg": 290
      },
      {
        "level": 3,
        "name": "Taverna Bárbara Nivel 3",
        "image": "/assets/towers/barbarians/tier-3.webp",
        "cost": 280,
        "unitCount": 2,
        "health": 1900,
        "armor": "0",
        "meleeSpeed": 1.1,
        "meleeMinDmg": 400,
        "meleeMaxDmg": 420
      }
    ],
    "skills": [
      {
        "id": "throwing-axes",
        "name": "Lanzar Hachas",
        "kind": "skill",
        "icon": "/assets/towers/barbarians/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/attack-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "1.5s"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño mínimo",
            "baseValuesByTier": [80, 250, 450],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño máximo",
            "baseValuesByTier": [110, 350, 650],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          },
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValue": "100"
          }
        ]
      },
      {
        "id": "whirlwind-attack",
        "name": "Ataque Torbellino",
        "kind": "skill",
        "icon": "/assets/towers/barbarians/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "170"
          },
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValue": "25%"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValue": 270,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValue": 300,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          }
        ]
      },
      {
        "id": "axe-rain",
        "name": "Lluvia de Hachas",
        "kind": "skill",
        "icon": "/assets/towers/barbarians/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "110"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "6s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectada",
            "fixedValue": "1"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Min",
            "baseValue": 360,
            "curve": "vitality10"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValue": 460,
            "curve": "vitality10"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          }
        ]
      }
    ]
  },
  {
    "id": "forest",
    "baseName": "Escondite de los Rangers",
    "rarity": "common",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "ranged",
    "levels": [
      {
        "level": 1,
        "name": "Escondite de los Rangers Nivel 1",
        "image": "/assets/towers/forest/tier-1.webp",
        "cost": 75,
        "atkSpeed": 0.6,
        "minDmg": 40,
        "maxDmg": 60,
        "damageType": "Físico",
        "range": 180
      },
      {
        "level": 2,
        "name": "Escondite de los Rangers Nivel 2",
        "image": "/assets/towers/forest/tier-2.webp",
        "cost": 165,
        "atkSpeed": 0.4,
        "minDmg": 60,
        "maxDmg": 80,
        "damageType": "Físico",
        "range": 190
      },
      {
        "level": 3,
        "name": "Escondite de los Rangers Nivel 3",
        "image": "/assets/towers/forest/tier-3.webp",
        "cost": 265,
        "atkSpeed": 0.4,
        "minDmg": 90,
        "maxDmg": 110,
        "damageType": "Físico",
        "range": 210
      }
    ],
    "skills": [
      {
        "id": "forest-vines",
        "name": "Lianas del Bosque",
        "kind": "skill",
        "icon": "/assets/towers/forest/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValuesByTier": ["11%", "15%", "19%"]
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "2.3s"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DPS min",
            "baseValuesByTier": [52.35, 62.94, 78.52],
            "customRate": 1.082
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DPS máx",
            "baseValuesByTier": [52.35, 62.94, 78.52],
            "customRate": 1.082
          }
        ]
      },
      {
        "id": "poison-arrow",
        "name": "Flecha venenosa",
        "kind": "skill",
        "icon": "/assets/towers/forest/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "162"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "13s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "5s"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DPS min",
            "baseValue": 463.5,
            "customRate": 1.099516
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DPS máx",
            "baseValue": 463.5,
            "customRate": 1.099516
          }
        ]
      },
      {
        "id": "green-defenders",
        "name": "Defensores Verdes",
        "kind": "skill",
        "icon": "/assets/towers/forest/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "150"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "19s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "3"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValue": 1600,
            "customRate": 1.092506
          },
          {
            "icon": "/assets/icons/attack-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "—"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValue": 120,
            "customRate": 1.127
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValue": 148.76,
            "customRate": 1.139241
          },
          {
            "icon": "/assets/icons/speed.webp",
            "label": "Velocidad",
            "fixedValue": "2"
          }
        ]
      }
    ]
  },
  {
    "id": "paladin",
    "baseName": "Cuartel de Paladines",
    "rarity": "common",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "barrack",
    "levels": [
      {
        "level": 1,
        "name": "Cuartel de Paladines Nivel 1",
        "image": "/assets/towers/paladin/tier-1.webp",
        "cost": 70,
        "unitCount": 2,
        "health": 1290,
        "healthRate": 1.10803,
        "armor": "20%",
        "meleeSpeed": 1.2,
        "meleeMinDmg": 70,
        "meleeMaxDmg": 80
      },
      {
        "level": 2,
        "name": "Cuartel de Paladines Nivel 2",
        "image": "/assets/towers/paladin/tier-2.webp",
        "cost": 150,
        "unitCount": 2,
        "health": 1820,
        "armor": "40%",
        "meleeSpeed": 1.2,
        "meleeMinDmg": 90,
        "meleeMaxDmg": 100
      },
      {
        "level": 3,
        "name": "Cuartel de Paladines Nivel 3",
        "image": "/assets/towers/paladin/tier-3.webp",
        "cost": 270,
        "unitCount": 2,
        "health": 2050,
        "armor": "60%",
        "meleeSpeed": 1.2,
        "meleeMinDmg": 100,
        "meleeMaxDmg": 120
      }
    ],
    "skills": [
      {
        "id": "iron-will",
        "name": "Voluntad de Hierro",
        "kind": "skill",
        "icon": "/assets/towers/paladin/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValuesByTier": ["12%", "17%", "22%"]
          }
        ]
      },
      {
        "id": "holy-strike",
        "name": "Golpe Sagrado",
        "kind": "skill",
        "icon": "/assets/towers/paladin/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "130"
          },
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValue": "30%"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValue": 300,
            "customRate": 1.0349
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValue": 385,
            "customRate": 1.04542
          }
        ]
      },
      {
        "id": "healing-light",
        "name": "Luz Sanadora",
        "kind": "skill",
        "icon": "/assets/towers/paladin/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "160"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "13s"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "HP Curado",
            "baseValue": 26,
            "linearStep": 2,
            "decimals": 0,
            "suffix": "%"
          }
        ]
      }
    ]
  },
  {
    "id": "mosquetero",
    "baseName": "Cuartel de Mosqueteros",
    "rarity": "common",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "ranged",
    "levels": [
      {
        "level": 1,
        "name": "Cuartel de Mosqueteros Nivel 1",
        "image": "/assets/towers/mosquetero/tier-1.webp",
        "cost": 80,
        "atkSpeed": 2,
        "minDmg": 100,
        "maxDmg": 130,
        "damageType": "Físico",
        "range": 270
      },
      {
        "level": 2,
        "name": "Cuartel de Mosqueteros Nivel 2",
        "image": "/assets/towers/mosquetero/tier-2.webp",
        "cost": 160,
        "atkSpeed": 2,
        "minDmg": 210,
        "maxDmg": 240,
        "damageType": "Físico",
        "range": 280
      },
      {
        "level": 3,
        "name": "Cuartel de Mosqueteros Nivel 3",
        "image": "/assets/towers/mosquetero/tier-3.webp",
        "cost": 260,
        "atkSpeed": 2,
        "minDmg": 210,
        "maxDmg": 240,
        "damageType": "Físico",
        "range": 290
      }
    ],
    "skills": [
      {
        "id": "piercing-shot",
        "name": "Golpe perforante",
        "kind": "skill",
        "icon": "/assets/towers/mosquetero/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/attack-speed.webp",
            "label": "Perfora",
            "fixedValuesByTier": ["48%", "53%", "64%"]
          }
        ]
      },
      {
        "id": "shrapnel-shot",
        "name": "Disparo de Esquirlas",
        "kind": "skill",
        "icon": "/assets/towers/mosquetero/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "160"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "11s"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValue": 1550.3,
            "customRate": 1.09
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValue": 1744,
            "customRate": 1.09
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Artillería"
          },
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValue": "160"
          }
        ]
      },
      {
        "id": "sniper-shots",
        "name": "Disparos de francotirador",
        "kind": "skill",
        "icon": "/assets/towers/mosquetero/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "200"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "19s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "3"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Min",
            "baseValue": 350,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValue": 400,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValue": "—"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          }
        ]
      }
    ]
  },
  {
    "id": "monje",
    "baseName": "Mago Hechicero",
    "rarity": "common",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "magic",
    "levels": [
      {
        "level": 1,
        "name": "Mago Hechicero Nivel 1",
        "image": "/assets/towers/monje/tier-1.webp",
        "cost": 75,
        "atkSpeed": 1.3,
        "minDmg": 150,
        "maxDmg": 175,
        "damageType": "Mágico",
        "range": 150
      },
      {
        "level": 2,
        "name": "Mago Hechicero Nivel 2",
        "image": "/assets/towers/monje/tier-2.webp",
        "cost": 170,
        "atkSpeed": 1.3,
        "minDmg": 312.5,
        "maxDmg": 400,
        "damageType": "Mágico",
        "range": 155
      },
      {
        "level": 3,
        "name": "Mago Hechicero Nivel 3",
        "image": "/assets/towers/monje/tier-3.webp",
        "cost": 255,
        "atkSpeed": 1.3,
        "minDmg": 475,
        "maxDmg": 550,
        "damageType": "Mágico",
        "range": 160
      }
    ],
    "skills": [
      {
        "id": "curse",
        "name": "Maldición",
        "kind": "skill",
        "icon": "/assets/towers/monje/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValuesByTier": ["10s", "11s", "12s"]
          },
          {
            "icon": "/assets/icons/reduction.webp",
            "label": "Reducción de armadura",
            "fixedValuesByTier": ["56%", "63%", "75%"]
          }
        ]
      },
      {
        "id": "polymorph",
        "name": "Polimorfia",
        "kind": "skill",
        "icon": "/assets/towers/monje/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "135"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "14s"
          },
          {
            "icon": "/assets/icons/reduction.webp",
            "label": "Reducción de salud",
            "baseValue": 48,
            "linearStep": 1,
            "decimals": 0,
            "suffix": "%"
          }
        ]
      },
      {
        "id": "summon-elemental",
        "name": "Invocar Elemental",
        "kind": "skill",
        "icon": "/assets/towers/monje/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "165"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "23s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "1"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValue": 3750,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/armor.webp",
            "label": "Armadura",
            "fixedValue": "40%"
          },
          {
            "icon": "/assets/icons/attack-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "2.5s"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValue": 750,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValue": 875,
            "curve": "damage15"
          }
        ]
      }
    ]
  },
  {
    "id": "explorador",
    "baseName": "Arqueros Exploradores",
    "rarity": "rare",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "barrack",
    "levels": [
      {
        "level": 1,
        "name": "Arqueros Exploradores Nivel 1",
        "image": "/assets/towers/explorador/tier-1.webp",
        "cost": 70,
        "unitCount": 2,
        "health": 787.5,
        "armor": "0",
        "meleeSpeed": 1.3,
        "meleeMinDmg": 42,
        "meleeMaxDmg": 52.5,
        "atkSpeed": 1.3,
        "minDmg": 73.5,
        "maxDmg": 94.5,
        "damageType": "Físico",
        "range": 160
      },
      {
        "level": 2,
        "name": "Arqueros Exploradores Nivel 2",
        "image": "/assets/towers/explorador/tier-2.webp",
        "cost": 160,
        "unitCount": 2,
        "health": 1155,
        "armor": "25%",
        "meleeSpeed": 1.3,
        "meleeMinDmg": 73.5,
        "meleeMaxDmg": 105,
        "atkSpeed": 1.3,
        "minDmg": 126,
        "maxDmg": 178.5,
        "damageType": "Físico",
        "range": 180
      },
      {
        "level": 3,
        "name": "Arqueros Exploradores Nivel 3",
        "image": "/assets/towers/explorador/tier-3.webp",
        "cost": 270,
        "unitCount": 2,
        "health": 1312.5,
        "armor": "35%",
        "meleeSpeed": 1.3,
        "meleeMinDmg": 94.5,
        "meleeMaxDmg": 136.5,
        "atkSpeed": 1.3,
        "minDmg": 157.5,
        "maxDmg": 210,
        "damageType": "Físico",
        "range": 200
      }
    ],
    "skills": [
      {
        "id": "critical-hit",
        "name": "Golpe Crítico",
        "kind": "skill",
        "icon": "/assets/towers/explorador/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValuesByTier": ["45%", "55%", "60%"]
          },
          {
            "icon": "/assets/icons/buff.webp",
            "label": "Mejora",
            "fixedValuesByTier": ["120%", "130%", "140%"]
          }
        ]
      },
      {
        "id": "shoot-burn",
        "name": "Disparar",
        "kind": "skill",
        "icon": "/assets/towers/explorador/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "150"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "6s"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DPS min",
            "baseValue": 15.75,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DPS máx",
            "baseValue": 21,
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "target-practice",
        "name": "Práctica de Tiro",
        "kind": "skill",
        "icon": "/assets/towers/explorador/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "180"
          },
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValue": "100"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Min",
            "baseValue": 134.6,
            "curve": "vitality10"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValue": 195.3,
            "curve": "vitality10"
          }
        ]
      },
      {
        "id": "scout-passive",
        "name": "Precisión Heroica",
        "kind": "passive",
        "icon": "/assets/towers/explorador/passive-1.webp",
        "description": "3% aumento del daño a distancia del héroe.",
        "stats": []
      }
    ]
  },
  {
    "id": "sacred",
    "baseName": "Sagrado Santuario",
    "rarity": "rare",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "magic",
    "levels": [
      {
        "level": 1,
        "name": "Sagrado Santuario Nivel 1",
        "image": "/assets/towers/sacred/tier-1.webp",
        "cost": 75,
        "atkSpeed": 1.6,
        "minDmg": 115.5,
        "maxDmg": 210,
        "damageType": "Mágico",
        "range": 160
      },
      {
        "level": 2,
        "name": "Sagrado Santuario Nivel 2",
        "image": "/assets/towers/sacred/tier-2.webp",
        "cost": 145,
        "atkSpeed": 1.6,
        "minDmg": 273,
        "maxDmg": 315,
        "damageType": "Mágico",
        "range": 170
      },
      {
        "level": 3,
        "name": "Sagrado Santuario Nivel 3",
        "image": "/assets/towers/sacred/tier-3.webp",
        "cost": 240,
        "atkSpeed": 1.6,
        "minDmg": 441,
        "maxDmg": 472.5,
        "damageType": "Mágico",
        "range": 180
      }
    ],
    "skills": [
      {
        "id": "guardian-of-faith",
        "name": "Guardián de la Fe",
        "kind": "skill",
        "icon": "/assets/towers/sacred/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/buff.webp",
            "label": "Mejora",
            "fixedValuesByTier": ["30%", "35%", "40%"]
          }
        ]
      },
      {
        "id": "magic-blessing",
        "name": "Bendición Mágica",
        "kind": "skill",
        "icon": "/assets/towers/sacred/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "180"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "28s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "14s"
          },
          {
            "icon": "/assets/icons/buff.webp",
            "label": "Mejora de daño",
            "fixedValue": "85%"
          },
          {
            "icon": "/assets/icons/area-effect.webp",
            "label": "Área de efecto",
            "fixedValue": "200"
          }
        ]
      },
      {
        "id": "life-aura",
        "name": "Aura de vida",
        "kind": "skill",
        "icon": "/assets/towers/sacred/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "150"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "17s"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "HP Curado",
            "fixedValue": "50%"
          },
          {
            "icon": "/assets/icons/area-effect.webp",
            "label": "Área de efecto",
            "fixedValue": "180"
          }
        ]
      },
      {
        "id": "sacred-passive",
        "name": "Concentrar Invocación",
        "kind": "passive",
        "icon": "/assets/towers/sacred/passive-1.webp",
        "description": "2% disminución del tiempo de reutilización de los hechizos de invocación.",
        "stats": []
      }
    ]
  },
  {
    "id": "tesla",
    "baseName": "Tesla x104",
    "rarity": "rare",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "artillery",
    "levels": [
      {
        "level": 1,
        "name": "Tesla x104 Nivel 1",
        "image": "/assets/towers/tesla/tier-1.webp",
        "cost": 90,
        "atkSpeed": 2.5,
        "minDmg": 157.5,
        "maxDmg": 262.5,
        "damageType": "Artillería",
        "range": 165
      },
      {
        "level": 2,
        "name": "Tesla x104 Nivel 2",
        "image": "/assets/towers/tesla/tier-2.webp",
        "cost": 180,
        "atkSpeed": 2.5,
        "minDmg": 315,
        "maxDmg": 420,
        "damageType": "Artillería",
        "range": 175
      },
      {
        "level": 3,
        "name": "Tesla x104 Nivel 3",
        "image": "/assets/towers/tesla/tier-3.webp",
        "cost": 280,
        "atkSpeed": 2.5,
        "minDmg": 420,
        "maxDmg": 525,
        "damageType": "Artillería",
        "range": 185
      }
    ],
    "skills": [
      {
        "id": "circuit",
        "name": "Circuito",
        "kind": "skill",
        "icon": "/assets/towers/tesla/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "2"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValuesByTier": [106.37, 245.7, 310.8],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValuesByTier": [177.127, 327.6, 388.5],
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "overcharge",
        "name": "Sobrecarga",
        "kind": "skill",
        "icon": "/assets/towers/tesla/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "160"
          },
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValue": "50%"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValue": 210,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValue": 273,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          }
        ]
      },
      {
        "id": "tesla-skill-3",
        "name": "Thunderbolt",
        "kind": "skill",
        "icon": "/assets/towers/tesla/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "130"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "baseValue": 15.4,
            "linearStep": -0.2,
            "decimals": 1,
            "suffix": "s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "4.5s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "1"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Mín",
            "baseValue": 210,
            "curve": "vitality10"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValue": 315,
            "curve": "vitality10"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          }
        ]
      },
      {
        "id": "tesla-passive",
        "name": "Prisa de Infantería",
        "kind": "passive",
        "icon": "/assets/towers/tesla/passive-1.webp",
        "description": "2% aumento de la velocidad de los aliados.",
        "stats": []
      }
    ]
  },
  {
    "id": "glaciar",
    "baseName": "Druida Glaciar",
    "rarity": "rare",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "artillery",
    "levels": [
      {
        "level": 1,
        "name": "Druida Glaciar Nivel 1",
        "image": "/assets/towers/glaciar/tier-1.webp",
        "cost": 80,
        "atkSpeed": 2.4,
        "minDmg": 143,
        "maxDmg": 169,
        "damageType": "Artillería/Mágico",
        "range": 150
      },
      {
        "level": 2,
        "name": "Druida Glaciar Nivel 2",
        "image": "/assets/towers/glaciar/tier-2.webp",
        "cost": 160,
        "atkSpeed": 2.4,
        "minDmg": 286,
        "maxDmg": 312,
        "damageType": "Artillería/Mágico",
        "range": 155
      },
      {
        "level": 3,
        "name": "Druida Glaciar Nivel 3",
        "image": "/assets/towers/glaciar/tier-3.webp",
        "cost": 275,
        "atkSpeed": 2.4,
        "minDmg": 468,
        "maxDmg": 520,
        "damageType": "Artillería/Mágico",
        "range": 160
      }
    ],
    "skills": [
      {
        "id": "ice-path",
        "name": "Camino de hielo",
        "kind": "skill",
        "icon": "/assets/towers/glaciar/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValuesByTier": ["1s", "1.5s", "2s"]
          },
          {
            "icon": "/assets/icons/reduction.webp",
            "label": "Debuff",
            "fixedValuesByTier": ["39%", "65%", "65%"]
          }
        ]
      },
      {
        "id": "ice-giant",
        "name": "Gigante de Hielo",
        "kind": "skill",
        "icon": "/assets/towers/glaciar/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "230"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "31s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "1"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValue": 11050.13,
            "customRate": 1.086749
          },
          {
            "icon": "/assets/icons/armor.webp",
            "label": "Armadura",
            "fixedValue": "95%"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValue": 415.502,
            "customRate": 1.092633
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValue": 481.524,
            "customRate": 1.126877
          }
        ]
      },
      {
        "id": "ice-storm",
        "name": "Tormenta de hielo",
        "kind": "skill",
        "icon": "/assets/towers/glaciar/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "210"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "20s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "12s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "1"
          }
        ]
      },
      {
        "id": "glaciar-passive",
        "name": "Prisa heroica",
        "kind": "passive",
        "icon": "/assets/towers/glaciar/passive-1.webp",
        "description": "2% aumento de la velocidad del héroe.",
        "stats": []
      }
    ]
  },
  {
    "id": "arcano",
    "baseName": "Mago Arcano",
    "rarity": "epic",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "magic",
    "levels": [
      {
        "level": 1,
        "name": "Mago Arcano Nivel 1",
        "image": "/assets/towers/arcano/tier-1.webp",
        "cost": 80,
        "atkSpeed": 2,
        "minDmg": 209,
        "maxDmg": 253,
        "damageType": "Mágico",
        "range": 150
      },
      {
        "level": 2,
        "name": "Mago Arcano Nivel 2",
        "image": "/assets/towers/arcano/tier-2.webp",
        "cost": 180,
        "atkSpeed": 2,
        "minDmg": 462,
        "maxDmg": 517,
        "damageType": "Mágico",
        "range": 160
      },
      {
        "level": 3,
        "name": "Mago Arcano Nivel 3",
        "image": "/assets/towers/arcano/tier-3.webp",
        "cost": 270,
        "atkSpeed": 2,
        "minDmg": 660,
        "maxDmg": 715,
        "damageType": "Mágico",
        "range": 170
      }
    ],
    "skills": [
      {
        "id": "magic-rupture",
        "name": "Ruptura mágica",
        "kind": "skill",
        "icon": "/assets/towers/arcano/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValuesByTier": ["30%", "40%", "40%"]
          },
          {
            "icon": "/assets/icons/reduction.webp",
            "label": "Debuff",
            "fixedValuesByTier": ["50%", "60%", "70%"]
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValuesByTier": ["10s", "11s", "13s"]
          }
        ]
      },
      {
        "id": "teleport",
        "name": "Teletransporte",
        "kind": "skill",
        "icon": "/assets/towers/arcano/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "190"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "25s"
          },
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValue": "80"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "4"
          },
          {
            "icon": "/assets/icons/area-effect.webp",
            "label": "Casillas movidas",
            "baseValue": 1.4,
            "linearStep": 0.04,
            "decimals": 2
          }
        ]
      },
      {
        "id": "death-ray",
        "name": "Rayo de la muerte",
        "kind": "skill",
        "icon": "/assets/towers/arcano/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "baseValue": 200,
            "linearStep": -4,
            "capAtLevel": 12,
            "decimals": 0
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño mínimo",
            "baseValue": 1800,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño máximo",
            "baseValue": 2200,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Magia"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "baseValue": 24.8,
            "linearStep": -0.8,
            "capAtLevel": 12,
            "decimals": 1,
            "suffix": "s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "1"
          }
        ]
      },
      {
        "id": "arcano-passive",
        "name": "Ira de Maná",
        "kind": "passive",
        "icon": "/assets/towers/arcano/passive-1.webp",
        "description": "3% aumento en el daño de todos los hechizos.",
        "stats": []
      }
    ]
  },
  {
    "id": "cazador",
    "baseName": "Puesto de Cazadores",
    "rarity": "rare",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "ranged",
    "levels": [
      {
        "level": 1,
        "name": "Puesto de Cazadores Nivel 1",
        "image": "/assets/towers/cazador/tier-1.webp",
        "cost": 80,
        "atkSpeed": 0.8,
        "minDmg": 73.5,
        "maxDmg": 105,
        "damageType": "Físico",
        "range": 150
      },
      {
        "level": 2,
        "name": "Puesto de Cazadores Nivel 2",
        "image": "/assets/towers/cazador/tier-2.webp",
        "cost": 155,
        "atkSpeed": 0.8,
        "minDmg": 157.5,
        "maxDmg": 178.5,
        "damageType": "Físico",
        "range": 155
      },
      {
        "level": 3,
        "name": "Puesto de Cazadores Nivel 3",
        "image": "/assets/towers/cazador/tier-3.webp",
        "cost": 245,
        "atkSpeed": 0.8,
        "minDmg": 231,
        "maxDmg": 283.5,
        "damageType": "Físico",
        "range": 160
      }
    ],
    "skills": [
      {
        "id": "eagle-hunting",
        "name": "Cazando águilas",
        "kind": "skill",
        "icon": "/assets/towers/cazador/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/attack-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "1s"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño mínimo",
            "baseValuesByTier": [262.5, 409.5, 472.5],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño máximo",
            "baseValuesByTier": [367.5, 472.5, 577.5],
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "bear-traps",
        "name": "Trampas de oso",
        "kind": "skill",
        "icon": "/assets/towers/cazador/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "140"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Min",
            "baseValue": 294,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValue": 399,
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "scout-and-hunt",
        "name": "Explorar y cazar",
        "kind": "skill",
        "icon": "/assets/towers/cazador/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "160"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "1"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValue": 2572.5,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValue": 472.5,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValue": 577.5,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/speed.webp",
            "label": "Velocidad",
            "fixedValue": "1.5"
          }
        ]
      },
      {
        "id": "cazador-passive",
        "name": "Fatiga del Invasor",
        "kind": "passive",
        "icon": "/assets/towers/cazador/passive-1.webp",
        "description": "3% disminución de la velocidad de los enemigos.",
        "stats": []
      }
    ]
  },
  {
    "id": "creep",
    "baseName": "Arco Crepuscular",
    "rarity": "legendary",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "ranged",
    "levels": [
      {
        "level": 1,
        "name": "Arco Crepuscular Nivel 1",
        "image": "/assets/towers/creep/tier-1.webp",
        "cost": 105,
        "atkSpeed": 2,
        "minDmg": 165,
        "maxDmg": 220,
        "damageType": "Físico",
        "range": 240
      },
      {
        "level": 2,
        "name": "Arco Crepuscular Nivel 2",
        "image": "/assets/towers/creep/tier-2.webp",
        "cost": 210,
        "atkSpeed": 2,
        "minDmg": 330,
        "maxDmg": 385,
        "damageType": "Físico",
        "range": 255
      },
      {
        "level": 3,
        "name": "Arco Crepuscular Nivel 3",
        "image": "/assets/towers/creep/tier-3.webp",
        "cost": 315,
        "atkSpeed": 2,
        "minDmg": 473,
        "maxDmg": 539,
        "damageType": "Físico",
        "range": 270
      }
    ],
    "skills": [
      {
        "id": "enemy-focus",
        "name": "Enfoque enemigo",
        "kind": "skill",
        "icon": "/assets/towers/creep/skill-1.webp",
        "scalesWithTowerTier": true,
        "description": "La torre puede cambiar su enfoque de daño de apuntar al enemigo más cercano a la salida a apuntar al enemigo con mayor vida máxima.",
        "stats": []
      },
      {
        "id": "blade-support",
        "name": "Apoyo de cuchillas",
        "kind": "skill",
        "icon": "/assets/towers/creep/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "195"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "2"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValue": 1485,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/armor.webp",
            "label": "Armadura",
            "fixedValue": "25%"
          },
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValue": "45%"
          },
          {
            "icon": "/assets/icons/attack-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "1.2s"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño mínimo",
            "baseValue": 198,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño máximo",
            "baseValue": 242,
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "silent-hunt",
        "name": "Caza silenciosa",
        "kind": "skill",
        "icon": "/assets/towers/creep/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "220"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "1"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "9s"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño mínimo",
            "baseValue": 165,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño máximo",
            "baseValue": 220,
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "thrill-of-the-hunt",
        "name": "Emoción de la caza",
        "kind": "skill",
        "icon": "/assets/towers/creep/skill-4.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/buff.webp",
            "label": "Mejora",
            "fixedValue": "40%"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "12s"
          }
        ]
      },
      {
        "id": "creep-passive-1",
        "name": "Debilidad del invasor",
        "kind": "passive",
        "icon": "/assets/towers/creep/passive-1.webp",
        "description": "3% disminución del daño de los enemigos.",
        "stats": []
      },
      {
        "id": "creep-passive-2",
        "name": "Precisión Heroica",
        "kind": "passive",
        "icon": "/assets/towers/creep/passive-2.webp",
        "description": "5% aumento del daño a distancia del héroe.",
        "stats": []
      }
    ]
  },
  {
    "id": "gema",
    "baseName": "Gema Llameante",
    "rarity": "legendary",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "magic",
    "levels": [
      {
        "level": 1,
        "name": "Gema Llameante Nivel 1",
        "image": "/assets/towers/gema/tier-1.webp",
        "cost": 120,
        "atkSpeed": 0.2,
        "minDmg": 17.6,
        "maxDmg": 17.6,
        "damageType": "Mágico",
        "range": 175
      },
      {
        "level": 2,
        "name": "Gema Llameante Nivel 2",
        "image": "/assets/towers/gema/tier-2.webp",
        "cost": 220,
        "atkSpeed": 0.2,
        "minDmg": 30.15,
        "maxDmg": 30.15,
        "damageType": "Mágico",
        "range": 175
      },
      {
        "level": 3,
        "name": "Gema Llameante Nivel 3",
        "image": "/assets/towers/gema/tier-3.webp",
        "cost": 320,
        "atkSpeed": 0.2,
        "minDmg": 42.35,
        "maxDmg": 42.35,
        "damageType": "Mágico",
        "range": 175
      }
    ],
    "skills": [
      {
        "id": "unstable-power",
        "name": "Poder inestable",
        "kind": "skill",
        "icon": "/assets/towers/gema/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValuesByTier": ["60", "60", "60"]
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValuesByTier": [275, 385, 440],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValuesByTier": [330, 440, 495],
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "multiplication-gem",
        "name": "Gema de multiplicación",
        "kind": "skill",
        "icon": "/assets/towers/gema/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "210"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "2"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Min",
            "baseValue": 35.2,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValue": 35.2,
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "eldritch-call",
        "name": "Llamado Eldritch",
        "kind": "skill",
        "icon": "/assets/towers/gema/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "195"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "33s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "1"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValue": 5600,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/armor-magic.webp",
            "label": "Resistencia mágica",
            "fixedValue": "95%"
          },
          {
            "icon": "/assets/icons/melee-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "1.2s"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValue": 80,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValue": 130,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "14s"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño mínimo",
            "baseValue": 150,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño máximo",
            "baseValue": 200,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Verdadero"
          }
        ]
      },
      {
        "id": "destructive-ray",
        "name": "Rayo destructivo",
        "kind": "skill",
        "icon": "/assets/towers/gema/skill-4.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValuesByTier": ["38s", "36s", "34s"]
          },
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValuesByTier": ["8%", "10%", "12%"]
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño Mín",
            "baseValuesByTier": [275, 440, 550],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño máximo",
            "baseValuesByTier": [330, 495, 605],
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "gema-passive-1",
        "name": "Fuerza mágica",
        "kind": "passive",
        "icon": "/assets/towers/gema/passive-1.webp",
        "description": "5% aumento del daño de las torres mágicas.",
        "stats": []
      },
      {
        "id": "gema-passive-2",
        "name": "Enfoque de Maná",
        "kind": "passive",
        "icon": "/assets/towers/gema/passive-2.webp",
        "description": "2% disminución del tiempo de reutilización de todos los hechizos.",
        "stats": []
      }
    ]
  },
  {
    "id": "mech",
    "baseName": "Mecha de Batalla",
    "rarity": "legendary",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "artillery",
    "levels": [
      {
        "level": 1,
        "name": "Mecha de Batalla Nivel 1",
        "image": "/assets/towers/mech/tier-1.webp",
        "cost": 105,
        "atkSpeed": 2,
        "minDmg": 110,
        "maxDmg": 209,
        "damageType": "Artillería",
        "range": 160
      },
      {
        "level": 2,
        "name": "Mecha de Batalla Nivel 2",
        "image": "/assets/towers/mech/tier-2.webp",
        "cost": 190,
        "atkSpeed": 2,
        "minDmg": 220,
        "maxDmg": 319,
        "damageType": "Artillería",
        "range": 170
      },
      {
        "level": 3,
        "name": "Mecha de Batalla Nivel 3",
        "image": "/assets/towers/mech/tier-3.webp",
        "cost": 280,
        "atkSpeed": 2,
        "minDmg": 330,
        "maxDmg": 429,
        "damageType": "Artillería",
        "range": 180
      }
    ],
    "skills": [
      {
        "id": "mechanical-power",
        "name": "Poder mecánico",
        "kind": "skill",
        "icon": "/assets/towers/mech/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValuesByTier": ["100", "130", "160"]
          }
        ]
      },
      {
        "id": "wasp-missile",
        "name": "Misil Avispa",
        "kind": "skill",
        "icon": "/assets/towers/mech/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "205"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "15s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "2"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValue": 620,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValue": 720,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Verdadero"
          }
        ]
      },
      {
        "id": "waste-disposal",
        "name": "Descarte de residuos",
        "kind": "skill",
        "icon": "/assets/towers/mech/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "160"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "18s"
          },
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValue": "100"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "5s"
          },
          {
            "icon": "/assets/icons/reduction.webp",
            "label": "Lento",
            "fixedValue": "-40%"
          }
        ]
      },
      {
        "id": "minefield",
        "name": "Campo de minas",
        "kind": "skill",
        "icon": "/assets/towers/mech/skill-4.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValuesByTier": ["24s", "22s", "20s"]
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "20s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "6"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Mín",
            "baseValuesByTier": [330, 385, 440],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValuesByTier": [385, 440, 495],
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "mech-passive-1",
        "name": "Decadencia del Invasor",
        "kind": "passive",
        "icon": "/assets/towers/mech/passive-1.webp",
        "description": "3% de disminución de la armadura física de los enemigos.",
        "stats": []
      },
      {
        "id": "mech-passive-2",
        "name": "Fortaleza de infantería",
        "kind": "passive",
        "icon": "/assets/towers/mech/passive-2.webp",
        "description": "2% aumento en la armadura de los aliados.",
        "stats": []
      }
    ]
  },
  {
    "id": "nigromante",
    "baseName": "Nigromante",
    "rarity": "epic",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "magic",
    "levels": [
      {
        "level": 1,
        "name": "Nigromante Nivel 1",
        "image": "/assets/towers/nigromante/tier-1.webp",
        "cost": 90,
        "atkSpeed": 1.1,
        "minDmg": 132,
        "maxDmg": 154,
        "damageType": "Mágico",
        "range": 150
      },
      {
        "level": 2,
        "name": "Nigromante Nivel 2",
        "image": "/assets/towers/nigromante/tier-2.webp",
        "cost": 190,
        "atkSpeed": 1.1,
        "minDmg": 264,
        "maxDmg": 319,
        "damageType": "Mágico",
        "range": 155
      },
      {
        "level": 3,
        "name": "Nigromante Nivel 3",
        "image": "/assets/towers/nigromante/tier-3.webp",
        "cost": 290,
        "atkSpeed": 1.1,
        "minDmg": 407,
        "maxDmg": 451,
        "damageType": "Mágico",
        "range": 160
      }
    ],
    "skills": [
      {
        "id": "skeletal-army",
        "name": "Ejército esquelético",
        "kind": "skill",
        "icon": "/assets/towers/nigromante/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValuesByTier": [600.041, 799.974, 999.894],
            "customRate": 1.0925
          },
          {
            "icon": "/assets/icons/armor.webp",
            "label": "Armadura",
            "fixedValue": "0%"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValuesByTier": [79.876, 109.864, 149.827],
            "customRate": 1.12715
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValuesByTier": [100.109, 130.09, 180.052],
            "customRate": 1.1385
          },
          {
            "icon": "/assets/icons/attack-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "1.2s"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud Unid. 2",
            "baseValuesByTier": [1599.896, 1800.019, 2000.166],
            "customRate": 1.0925
          },
          {
            "icon": "/assets/icons/armor.webp",
            "label": "Armadura Unid. 2",
            "fixedValuesByTier": ["95%", "95%", "95%"]
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mín. Unid. 2",
            "baseValuesByTier": [119.833, 149.827, 179.855],
            "customRate": 1.12715
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máx. Unid. 2",
            "baseValuesByTier": [150.046, 180.052, 219.903],
            "customRate": 1.1385
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Vel. atq. Unid. 2",
            "fixedValue": "1.3s"
          },
          {
            "icon": "/assets/icons/speed.webp",
            "label": "Velocidad",
            "fixedValuesByTier": ["0.9", "0.9", "0.8"]
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          }
        ]
      },
      {
        "id": "pestilence",
        "name": "Pestilencia",
        "kind": "skill",
        "icon": "/assets/towers/nigromante/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "170"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "16s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "7s"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DOT mín",
            "baseValue": 242,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DOT máx",
            "baseValue": 264,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValue": "155"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Verdadero"
          }
        ]
      },
      {
        "id": "death-rider",
        "name": "Montura de la muerte",
        "kind": "skill",
        "icon": "/assets/towers/nigromante/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "200"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "27s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "1"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValue": 5995,
            "customRate": 1.144251
          },
          {
            "icon": "/assets/icons/armor.webp",
            "label": "Armadura",
            "fixedValue": "95%"
          },
          {
            "icon": "/assets/icons/attack-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "1.6s"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValue": 286.036,
            "customRate": 1.14422
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValue": 330.112,
            "customRate": 1.14422
          },
          {
            "icon": "/assets/icons/buff.webp",
            "label": "Mejora",
            "fixedValue": "30%"
          }
        ]
      },
      {
        "id": "nigromante-passive",
        "name": "Revivir Heroico",
        "kind": "passive",
        "icon": "/assets/towers/nigromante/passive-1.webp",
        "description": "6% disminución del tiempo de reaparición del héroe.",
        "stats": []
      }
    ]
  },
  {
    "id": "rockets",
    "baseName": "Artilleros Cohete",
    "rarity": "epic",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "barrack",
    "levels": [
      {
        "level": 1,
        "name": "Artilleros Cohete Nivel 1",
        "image": "/assets/towers/rockets/tier-1.webp",
        "cost": 80,
        "unitCount": 2,
        "health": 455.5,
        "armor": "25%",
        "meleeSpeed": 1.3,
        "meleeMinDmg": 52.25,
        "meleeMaxDmg": 73.15,
        "atkSpeed": 2,
        "minDmg": 143,
        "maxDmg": 187,
        "damageType": "Físico",
        "range": 170
      },
      {
        "level": 2,
        "name": "Artilleros Cohete Nivel 2",
        "image": "/assets/towers/rockets/tier-2.webp",
        "cost": 175,
        "unitCount": 2,
        "health": 693,
        "armor": "25%",
        "meleeSpeed": 1.2,
        "meleeMinDmg": 83.6,
        "meleeMaxDmg": 104.5,
        "atkSpeed": 2,
        "minDmg": 308,
        "maxDmg": 352,
        "damageType": "Físico",
        "range": 175
      },
      {
        "level": 3,
        "name": "Artilleros Cohete Nivel 3",
        "image": "/assets/towers/rockets/tier-3.webp",
        "cost": 280,
        "unitCount": 2,
        "health": 900.9,
        "armor": "25%",
        "meleeSpeed": 1.2,
        "meleeMinDmg": 114.95,
        "meleeMaxDmg": 146.3,
        "atkSpeed": 2,
        "minDmg": 407,
        "maxDmg": 440,
        "damageType": "Físico",
        "range": 180
      }
    ],
    "skills": [
      {
        "id": "aerial-maneuver",
        "name": "Maniobra Aérea",
        "kind": "skill",
        "icon": "/assets/towers/rockets/skill-1.webp",
        "scalesWithTowerTier": true,
        "description": "Los Artilleros pueden activar sus propulsores para volar sobre el camino o desactivarlos para luchar en el suelo. (Habilidad siempre disponible)",
        "stats": []
      },
      {
        "id": "phosphoric-coating",
        "name": "Revestimiento Fosfórico",
        "kind": "skill",
        "icon": "/assets/towers/rockets/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "140"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "2s"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValue": 30,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValue": 50,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-effect.webp",
            "label": "Área de efecto",
            "fixedValue": "90"
          },
          {
            "icon": "/assets/icons/reduction.webp",
            "label": "Reducción",
            "fixedValue": "2%"
          }
        ]
      },
      {
        "id": "stinger-missile",
        "name": "Misil Aguijón",
        "kind": "skill",
        "icon": "/assets/towers/rockets/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "185"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "28s"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño mínimo",
            "baseValue": 2000,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño máximo",
            "baseValue": 2000,
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "rockets-passive",
        "name": "Fortaleza de Infantería",
        "kind": "passive",
        "icon": "/assets/towers/rockets/passive-1.webp",
        "description": "2% aumento en la armadura de los aliados.",
        "stats": []
      }
    ]
  },
  {
    "id": "royal",
    "baseName": "Arqueros Reales",
    "rarity": "rare",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "ranged",
    "levels": [
      {
        "level": 1,
        "name": "Arqueros Reales Nivel 1",
        "image": "/assets/towers/royal/tier-1.webp",
        "cost": 75,
        "atkSpeed": 0.6,
        "minDmg": 42,
        "maxDmg": 63,
        "damageType": "Físico",
        "range": 200
      },
      {
        "level": 2,
        "name": "Arqueros Reales Nivel 2",
        "image": "/assets/towers/royal/tier-2.webp",
        "cost": 150,
        "atkSpeed": 0.6,
        "minDmg": 84,
        "maxDmg": 94.5,
        "damageType": "Físico",
        "range": 215
      },
      {
        "level": 3,
        "name": "Arqueros Reales Nivel 3",
        "image": "/assets/towers/royal/tier-3.webp",
        "cost": 220,
        "atkSpeed": 0.5,
        "minDmg": 94.5,
        "maxDmg": 115.5,
        "damageType": "Físico",
        "range": 230
      }
    ],
    "skills": [
      {
        "id": "sharp-tips",
        "name": "Puntas afiladas",
        "kind": "skill",
        "icon": "/assets/towers/royal/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/buff.webp",
            "label": "Mejora",
            "fixedValuesByTier": [
              "110%",
              "140%",
              "170%"
            ]
          }
        ]
      },
      {
        "id": "raptor-eagle",
        "name": "Águila rapaz",
        "kind": "skill",
        "icon": "/assets/towers/royal/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "150"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "9s"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño Mín",
            "baseValue": 168,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño Máx",
            "baseValue": 315,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          }
        ]
      },
      {
        "id": "armor-piercer",
        "name": "Perforador de armadura",
        "kind": "skill",
        "icon": "/assets/towers/royal/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "190"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "18s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "6s"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Min",
            "baseValue": 315,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño Máx",
            "baseValue": 420,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/reduction.webp",
            "label": "Reducción de armadura",
            "fixedValue": "95%"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Verdadero"
          }
        ]
      },
      {
        "id": "royal-passive",
        "name": "Fragilidad del Invasor",
        "kind": "passive",
        "icon": "/assets/towers/royal/passive-1.webp",
        "description": "2% disminución de la salud de los enemigos.",
        "stats": []
      }
    ]
  },
  {
    "id": "supreme",
    "baseName": "Mago Supremo",
    "rarity": "epic",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "magic",
    "levels": [
      {
        "level": 1,
        "name": "Mago Supremo Nivel 1",
        "image": "/assets/towers/supreme/tier-1.webp",
        "cost": 80,
        "atkSpeed": 1.3,
        "minDmg": 110,
        "maxDmg": 143,
        "damageType": "Mágico",
        "range": 150
      },
      {
        "level": 2,
        "name": "Mago Supremo Nivel 2",
        "image": "/assets/towers/supreme/tier-2.webp",
        "cost": 175,
        "atkSpeed": 1.3,
        "minDmg": 242,
        "maxDmg": 297,
        "damageType": "Mágico",
        "range": 155
      },
      {
        "level": 3,
        "name": "Mago Supremo Nivel 3",
        "image": "/assets/towers/supreme/tier-3.webp",
        "cost": 260,
        "atkSpeed": 1.3,
        "minDmg": 363,
        "maxDmg": 407,
        "damageType": "Mágico",
        "range": 160
      }
    ],
    "skills": [
      {
        "id": "critical-mass",
        "name": "Masa crítica",
        "kind": "skill",
        "icon": "/assets/towers/supreme/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "baseValuesByTier": [20, 30, 40],
            "customRate": 1,
            "milestoneLevelsByTier": [[4], [4, 7], [4, 8]],
            "milestoneRate": 1.15,
            "suffix": "%"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área mínimo",
            "baseValuesByTier": [176, 286, 462],
            "curve": "damage15",
            "milestoneLevelsByTier": [[4], [4, 7], [4, 8]],
            "milestoneRate": 1.05
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValuesByTier": [286, 396, 572],
            "curve": "damage15",
            "milestoneLevelsByTier": [[4], [4, 7], [4, 8]],
            "milestoneRate": 1.05
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Magia"
          }
        ]
      },
      {
        "id": "twister",
        "name": "Torbellino",
        "kind": "skill",
        "icon": "/assets/towers/supreme/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "baseValue": 160,
            "customRate": 1,
            "milestoneLevels": [8],
            "milestoneStep": -5
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "22s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "3s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "3"
          }
        ]
      },
      {
        "id": "dispel",
        "name": "Disipar",
        "kind": "skill",
        "icon": "/assets/towers/supreme/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "245"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "29s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "2"
          }
        ]
      },
      {
        "id": "supreme-passive",
        "name": "Propagación de Maná",
        "kind": "passive",
        "icon": "/assets/towers/supreme/passive-1.webp",
        "description": "2% aumento en el área de todos los hechizos.",
        "stats": []
      }
    ]
  },
  {
    "id": "taladro",
    "baseName": "Dwaarp",
    "rarity": "epic",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "artillery",
    "levels": [
      {
        "level": 1,
        "name": "Dwaarp Nivel 1",
        "image": "/assets/towers/taladro/tier-1.webp",
        "cost": 90,
        "atkSpeed": 3,
        "atkSpeedIcon": "melee",
        "minDmg": 77,
        "isAreaDamage": true,
        "maxDmg": 88,
        "damageType": "Artillería",
        "range": 145
      },
      {
        "level": 2,
        "name": "Dwaarp Nivel 2",
        "image": "/assets/towers/taladro/tier-2.webp",
        "cost": 190,
        "atkSpeed": 3,
        "atkSpeedIcon": "melee",
        "minDmg": 154,
        "isAreaDamage": true,
        "maxDmg": 176,
        "damageType": "Artillería",
        "range": 150
      },
      {
        "level": 3,
        "name": "Dwaarp Nivel 3",
        "image": "/assets/towers/taladro/tier-3.webp",
        "cost": 270,
        "atkSpeed": 3,
        "atkSpeedIcon": "melee",
        "minDmg": 220,
        "isAreaDamage": true,
        "maxDmg": 242,
        "damageType": "Artillería",
        "range": 155
      }
    ],
    "skills": [
      {
        "id": "shock-and-awe",
        "name": "Choque y asombro",
        "kind": "skill",
        "icon": "/assets/towers/taladro/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValuesByTier": ["0.3s", "0.5s", "0.5s"]
          }
        ]
      },
      {
        "id": "furnace-blast",
        "name": "Ráfaga de horno",
        "kind": "skill",
        "icon": "/assets/towers/taladro/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "165"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "20s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "6s"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DOT mín",
            "baseValue": 220,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DOT máx",
            "baseValue": 330,
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "earthquake",
        "name": "Terremoto",
        "kind": "skill",
        "icon": "/assets/towers/taladro/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "190"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "13s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "3s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "3"
          }
        ]
      },
      {
        "id": "taladro-passive",
        "name": "Resistencia de Infantería",
        "kind": "passive",
        "icon": "/assets/towers/taladro/passive-1.webp",
        "description": "5% aumento en la salud de los aliados.",
        "stats": []
      }
    ]
  },
  {
    "id": "flute",
    "baseName": "Encantador de Flauta",
    "rarity": "rare",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "artillery",
    "levels": [
      {
        "level": 1,
        "name": "Encantador de Flauta Nivel 1",
        "image": "/assets/towers/flute/tier-1.webp",
        "cost": 80,
        "atkSpeed": 3.4,
        "atkSpeedIcon": "melee",
        "minDmg": 31.5,
        "maxDmg": 52.5,
        "isAreaDamage": true,
        "damageType": "Físico",
        "range": 150
      },
      {
        "level": 2,
        "name": "Encantador de Flauta Nivel 2",
        "image": "/assets/towers/flute/tier-2.webp",
        "cost": 170,
        "atkSpeed": 3.4,
        "atkSpeedIcon": "melee",
        "minDmg": 63,
        "maxDmg": 84,
        "isAreaDamage": true,
        "damageType": "Físico",
        "range": 155
      },
      {
        "level": 3,
        "name": "Encantador de Flauta Nivel 3",
        "image": "/assets/towers/flute/tier-3.webp",
        "cost": 260,
        "atkSpeed": 3.4,
        "atkSpeedIcon": "melee",
        "minDmg": 105,
        "maxDmg": 136.5,
        "isAreaDamage": true,
        "damageType": "Físico",
        "range": 160
      }
    ],
    "skills": [
      {
        "id": "snake-charm",
        "name": "Encantamiento de serpientes",
        "kind": "skill",
        "icon": "/assets/towers/flute/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "3s"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DOT mín",
            "baseValuesByTier": [
              21,
              73.5,
              141.75
            ],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DOT máx",
            "baseValuesByTier": [
              31.5,
              84,
              157.5
            ],
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "petrification",
        "name": "Petrificación",
        "kind": "skill",
        "icon": "/assets/towers/flute/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "140"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "15s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "5s"
          }
        ]
      },
      {
        "id": "basilisk",
        "name": "Basilisco",
        "kind": "skill",
        "icon": "/assets/towers/flute/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "150"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "25s"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValue": 7350,
            "customRate": 1.086749
          },
          {
            "icon": "/assets/icons/armor-magic.webp",
            "label": "Resistencia mágica",
            "fixedValue": "95%"
          },
          {
            "icon": "/assets/icons/speed.webp",
            "label": "Velocidad",
            "fixedValue": "0.8"
          }
        ]
      },
      {
        "id": "flute-passive",
        "name": "Explosión Mágica",
        "kind": "passive",
        "icon": "/assets/towers/flute/passive-1.webp",
        "description": "3% aumento del daño de habilidades de torres mágicas.",
        "stats": []
      }
    ]
  },
  {
    "id": "vampires",
    "baseName": "Mansión Carmesí",
    "rarity": "epic",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "barrack",
    "levels": [
      {
        "level": 1,
        "name": "Mansión Carmesí Nivel 1",
        "image": "/assets/towers/vampires/tier-1.webp",
        "cost": 70,
        "unitCount": 2,
        "health": 659.765,
        "healthRate": 1.10803,
        "armor": "0%",
        "meleeSpeed": 1.2,
        "meleeMinDmg": 165,
        "meleeMaxDmg": 220,
        "damageType": "Verdadero",
        "moveSpeed": 2
      },
      {
        "level": 2,
        "name": "Mansión Carmesí Nivel 2",
        "image": "/assets/towers/vampires/tier-2.webp",
        "cost": 150,
        "unitCount": 2,
        "health": 1320,
        "armor": "0%",
        "meleeSpeed": 1.2,
        "meleeMinDmg": 220,
        "meleeMaxDmg": 275,
        "damageType": "Verdadero",
        "moveSpeed": 2
      },
      {
        "level": 3,
        "name": "Mansión Carmesí Nivel 3",
        "image": "/assets/towers/vampires/tier-3.webp",
        "cost": 290,
        "unitCount": 3,
        "health": 1430,
        "armor": "0%",
        "meleeSpeed": 0.8,
        "meleeMinDmg": 275,
        "meleeMaxDmg": 330,
        "damageType": "Verdadero",
        "moveSpeed": 3
      }
    ],
    "skills": [
      {
        "id": "vampiric-drain",
        "name": "Drenaje vampírico",
        "kind": "skill",
        "icon": "/assets/towers/vampires/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/health.webp",
            "label": "HP Curado",
            "fixedValuesByTier": ["30%", "40%", "50%"]
          }
        ]
      },
      {
        "id": "blood-bite",
        "name": "Mordisco Sangriento",
        "kind": "skill",
        "icon": "/assets/towers/vampires/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "180"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "17s"
          },
          {
            "icon": "/assets/icons/area-effect.webp",
            "label": "Área de efecto",
            "fixedValue": "70"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "3s"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área",
            "baseValue": 660,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/area-damage.webp",
            "label": "Daño de área máximo",
            "baseValue": 770,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DOT mín",
            "baseValue": 110,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DOT máx",
            "baseValue": 220,
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "bat-familiars",
        "name": "Familiares Murciélago",
        "kind": "skill",
        "icon": "/assets/towers/vampires/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "220"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "29s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "1"
          },
          {
            "icon": "/assets/icons/armor-magic.webp",
            "label": "Resistencia mágica",
            "fixedValue": "95%"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValue": 2530,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud Unid. 2",
            "baseValue": 1320,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud Unid. 3",
            "baseValue": 660,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/speed.webp",
            "label": "Velocidad",
            "fixedValue": "0.8"
          },
          {
            "icon": "/assets/icons/speed.webp",
            "label": "Velocidad Unid. 2",
            "fixedValue": "1.1"
          },
          {
            "icon": "/assets/icons/speed.webp",
            "label": "Velocidad Unid. 3",
            "fixedValue": "1.4"
          }
        ]
      },
      {
        "id": "vampires-passive",
        "name": "Debilidad del invasor",
        "kind": "passive",
        "icon": "/assets/towers/vampires/passive-1.webp",
        "description": "3% disminución del daño de los enemigos.",
        "stats": []
      }
    ]
  },
  {
    "id": "asasin",
    "baseName": "Gremio de Asesinos",
    "rarity": "epic",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "barrack",
    "levels": [
      {
        "level": 1,
        "name": "Gremio de Asesinos Nivel 1",
        "image": "/assets/towers/asasin/tier-1.webp",
        "cost": 75,
        "unitCount": 2,
        "health": 770,
        "healthRate": 1.10803,
        "armor": "0%",
        "meleeSpeed": 0.6,
        "meleeMinDmg": 165,
        "meleeMaxDmg": 220
      },
      {
        "level": 2,
        "name": "Gremio de Asesinos Nivel 2",
        "image": "/assets/towers/asasin/tier-2.webp",
        "cost": 150,
        "unitCount": 2,
        "health": 990,
        "armor": "0%",
        "meleeSpeed": 0.6,
        "meleeMinDmg": 297,
        "meleeMaxDmg": 352
      },
      {
        "level": 3,
        "name": "Gremio de Asesinos Nivel 3",
        "image": "/assets/towers/asasin/tier-3.webp",
        "cost": 250,
        "unitCount": 2,
        "health": 1210,
        "armor": "0%",
        "meleeSpeed": 0.6,
        "meleeMinDmg": 418,
        "meleeMaxDmg": 440
      }
    ],
    "skills": [
      {
        "id": "dodge",
        "name": "Esquivar",
        "kind": "skill",
        "icon": "/assets/towers/asasin/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValuesByTier": ["30%", "45%", "60%"]
          }
        ]
      },
      {
        "id": "pickpocket",
        "name": "Robo al descuido",
        "kind": "skill",
        "icon": "/assets/towers/asasin/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "120"
          },
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValue": "30%"
          },
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Oro Extra",
            "fixedValue": "10"
          }
        ]
      },
      {
        "id": "sneak-attack",
        "name": "Ataque furtivo",
        "kind": "skill",
        "icon": "/assets/towers/asasin/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "210"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "28s"
          },
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValue": "25%"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValue": 660,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValue": 770,
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "asasin-passive",
        "name": "Fragilidad del Invasor",
        "kind": "passive",
        "icon": "/assets/towers/asasin/passive-1.webp",
        "description": "3% disminución de la salud de los enemigos.",
        "stats": []
      }
    ]
  },
  {
    "id": "ballesta",
    "baseName": "Fuerte de Ballesteros",
    "rarity": "epic",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "ranged",
    "levels": [
      {
        "level": 1,
        "name": "Fuerte de Ballesteros Nivel 1",
        "image": "/assets/towers/ballesta/tier-1.webp",
        "cost": 80,
        "atkSpeed": 0.5,
        "minDmg": 47.25,
        "maxDmg": 57,
        "damageType": "Físico",
        "range": 165
      },
      {
        "level": 2,
        "name": "Fuerte de Ballesteros Nivel 2",
        "image": "/assets/towers/ballesta/tier-2.webp",
        "cost": 170,
        "atkSpeed": 0.5,
        "minDmg": 99,
        "maxDmg": 110,
        "damageType": "Físico",
        "range": 175
      },
      {
        "level": 3,
        "name": "Fuerte de Ballesteros Nivel 3",
        "image": "/assets/towers/ballesta/tier-3.webp",
        "cost": 290,
        "atkSpeed": 0.3,
        "minDmg": 99,
        "maxDmg": 110,
        "damageType": "Físico",
        "range": 180
      }
    ],
    "skills": [
      {
        "id": "falconer",
        "name": "Cetrero",
        "kind": "skill",
        "icon": "/assets/towers/ballesta/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "baseValuesByTier": [
              2.333333,
              4.6,
              7.6
            ],
            "linearStepsByTier": [
              0.166667,
              0.1,
              0.1
            ],
            "decimals": 1,
            "suffix": "%"
          },
          {
            "icon": "/assets/icons/buff.webp",
            "label": "Mejora de alcance",
            "baseValuesByTier": [
              4.333333,
              6.333333,
              8.333333
            ],
            "linearStep": 0.166667,
            "decimals": 0,
            "suffix": "%"
          }
        ]
      },
      {
        "id": "barrage",
        "name": "Aluvión",
        "kind": "skill",
        "icon": "/assets/towers/ballesta/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "220"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "15s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Golpes",
            "fixedValue": "20"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño mínimo",
            "baseValue": 154,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño máximo",
            "baseValue": 176,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Físico"
          }
        ]
      },
      {
        "id": "short-sight",
        "name": "Vista corta",
        "kind": "skill",
        "icon": "/assets/towers/ballesta/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "180"
          },
          {
            "icon": "/assets/icons/reduction.webp",
            "label": "Reducción de alcance",
            "baseValue": 13,
            "linearStep": 0.5,
            "decimals": 1,
            "suffix": "%"
          },
          {
            "icon": "/assets/icons/reduction.webp",
            "label": "Debuff",
            "fixedValue": "20%"
          }
        ]
      },
      {
        "id": "ballesta-passive",
        "name": "Resistencia Heroica",
        "kind": "passive",
        "icon": "/assets/towers/ballesta/passive-1.webp",
        "description": "3% aumento en la salud del héroe.",
        "stats": []
      }
    ]
  },
  {
    "id": "denas",
    "baseName": "Bastión de Denas",
    "rarity": "legendary",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "barrack",
    "levels": [
      {
        "level": 1,
        "name": "Bastión de Denas Nivel 1",
        "image": "/assets/towers/denas/tier-1.webp",
        "cost": 90,
        "unitCount": 3,
        "health": 1100,
        "healthRate": 1.10803,
        "armorPercent": 23,
        "armorRate": 1.0204,
        "meleeSpeed": 1.2,
        "meleeMinDmg": 110,
        "meleeMaxDmg": 143
      },
      {
        "level": 2,
        "name": "Bastión de Denas Nivel 2",
        "image": "/assets/towers/denas/tier-2.webp",
        "cost": 180,
        "unitCount": 3,
        "health": 1430,
        "armorPercent": 34,
        "armorRate": 1.0204,
        "meleeSpeed": 1.2,
        "meleeMinDmg": 154,
        "meleeMaxDmg": 187
      },
      {
        "level": 3,
        "name": "Bastión de Denas Nivel 3",
        "image": "/assets/towers/denas/tier-3.webp",
        "cost": 290,
        "unitCount": 3,
        "health": 1760,
        "armorPercent": 46,
        "armorRate": 1.0204,
        "meleeSpeed": 1.2,
        "meleeMinDmg": 187,
        "meleeMaxDmg": 220
      }
    ],
    "skills": [
      {
        "id": "royal-tribute",
        "name": "Tributo regio",
        "kind": "skill",
        "icon": "/assets/towers/denas/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/buff.webp",
            "label": "Mejora",
            "fixedValuesByTier": [
              "12%",
              "17%",
              "22%"
            ]
          }
        ]
      },
      {
        "id": "royal-edict",
        "name": "Edicto Real",
        "kind": "skill",
        "icon": "/assets/towers/denas/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "160"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "30s"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "12s"
          },
          {
            "icon": "/assets/icons/buff.webp",
            "label": "Mejora de alcance",
            "fixedValue": "34%"
          },
          {
            "icon": "/assets/icons/buff.webp",
            "label": "Mejora de daño",
            "fixedValue": "54%"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "4"
          },
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValue": "200"
          }
        ]
      },
      {
        "id": "super-soldier-serum",
        "name": "Suero de súper soldado",
        "kind": "skill",
        "icon": "/assets/towers/denas/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "270"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "60s"
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValue": 12650,
            "customRate": 1.127
          },
          {
            "icon": "/assets/icons/armor.webp",
            "label": "Armadura",
            "fixedValue": "95%"
          },
          {
            "icon": "/assets/icons/melee-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "2.5s"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValue": 660,
            "customRate": 1.092506
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValue": 770,
            "customRate": 1.092506
          }
        ]
      },
      {
        "id": "royal-landing",
        "name": "Desembarco Real",
        "kind": "skill",
        "icon": "/assets/towers/denas/skill-4.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValuesByTier": [
              1320,
              1760,
              2090
            ],
            "customRatesByTier": [
              1.10803,
              1.10285,
              1.10285
            ]
          },
          {
            "icon": "/assets/icons/armor.webp",
            "label": "Armadura",
            "baseValuesByTier": [
              36,
              47,
              59
            ],
            "customRate": 1.0204,
            "suffix": "%"
          },
          {
            "icon": "/assets/icons/melee-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "1.2s"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValuesByTier": [
              143,
              176,
              209
            ],
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValuesByTier": [
              187,
              220,
              253
            ],
            "curve": "damage15"
          }
        ]
      },
      {
        "id": "denas-passive-1",
        "name": "Resistencia Heroica",
        "kind": "passive",
        "icon": "/assets/towers/denas/passive-1.webp",
        "description": "3% aumento en la salud del héroe.",
        "stats": []
      },
      {
        "id": "denas-passive-2",
        "name": "Prisa de Infantería",
        "kind": "passive",
        "icon": "/assets/towers/denas/passive-2.webp",
        "description": "3% aumento de la velocidad de los aliados.",
        "stats": []
      }
    ]
  },
  {
    "id": "momias",
    "baseName": "Altar Maldito",
    "rarity": "legendary",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "barrack",
    "levels": [
      {
        "level": 1,
        "name": "Altar Maldito Nivel 1",
        "image": "/assets/towers/momias/tier-1.webp",
        "cost": 85,
        "health": 1210,
        "healthRate": 1.10803,
        "armor": "0%",
        "meleeSpeed": 1.2,
        "meleeMinDmg": 88,
        "meleeMaxDmg": 132,
        "meleeDmgRate": 1.081,
        "secondUnit": {
          "health": 2200,
          "healthRate": 1.10803,
          "armor": "0%",
          "meleeSpeed": 2,
          "meleeMinDmg": 220,
          "meleeMaxDmg": 330,
          "meleeDmgRate": 1.081
        }
      },
      {
        "level": 2,
        "name": "Altar Maldito Nivel 2",
        "image": "/assets/towers/momias/tier-2.webp",
        "cost": 150,
        "health": 1540,
        "armor": "0%",
        "meleeSpeed": 1.2,
        "meleeMinDmg": 110,
        "meleeMaxDmg": 154,
        "meleeDmgRate": 1.081,
        "secondUnit": {
          "health": 2750,
          "armor": "0%",
          "meleeSpeed": 2,
          "meleeMinDmg": 330,
          "meleeMaxDmg": 385,
          "meleeDmgRate": 1.081
        }
      },
      {
        "level": 3,
        "name": "Altar Maldito Nivel 3",
        "image": "/assets/towers/momias/tier-3.webp",
        "cost": 280,
        "health": 1980,
        "armor": "0%",
        "meleeSpeed": 1.2,
        "meleeMinDmg": 140,
        "meleeMaxDmg": 180,
        "meleeDmgRate": 1.081,
        "secondUnit": {
          "health": 3300,
          "armor": "0%",
          "meleeSpeed": 2,
          "meleeMinDmg": 450,
          "meleeMaxDmg": 500,
          "meleeDmgRate": 1.081
        }
      }
    ],
    "skills": [
      {
        "id": "undying-curse",
        "name": "Maldición Inmortal",
        "kind": "skill",
        "icon": "/assets/towers/momias/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/probability.webp",
            "label": "Probabilidad",
            "fixedValuesByTier": [
              "15%",
              "20%",
              "25%"
            ]
          },
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValuesByTier": [
              "150",
              "160",
              "170"
            ]
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Cant. unidades",
            "fixedValue": "5"
          }
        ]
      },
      {
        "id": "cursed-blood",
        "name": "Sangre Maldita",
        "kind": "skill",
        "icon": "/assets/towers/momias/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "130"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "3s"
          },
          {
            "icon": "/assets/icons/reduction.webp",
            "label": "Debuff",
            "fixedValue": "40%"
          }
        ]
      },
      {
        "id": "ancient-sorcery",
        "name": "Hechicería Ancestral",
        "kind": "skill",
        "icon": "/assets/towers/momias/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "200"
          },
          {
            "icon": "/assets/icons/attack-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "1.3s"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño mínimo",
            "baseValue": 165,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/attack.webp",
            "label": "Daño máximo",
            "baseValue": 275,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValue": "170"
          },
          {
            "icon": "/assets/icons/damage-type.webp",
            "label": "Tipo de daño",
            "fixedValue": "Magia"
          }
        ]
      },
      {
        "id": "jackal-king-tribute",
        "name": "Tributo al Rey Chacal",
        "kind": "skill",
        "icon": "/assets/towers/momias/skill-4.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "fixedValue": "60s"
          },
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValuesByTier": [
              "150",
              "110",
              "80"
            ]
          },
          {
            "icon": "/assets/icons/health.webp",
            "label": "Salud",
            "baseValuesByTier": [
              18700,
              25300,
              30800
            ],
            "customRate": 1.104
          },
          {
            "icon": "/assets/icons/armor-magic.webp",
            "label": "Resistencia mágica",
            "fixedValue": "95%"
          },
          {
            "icon": "/assets/icons/speed.webp",
            "label": "Velocidad",
            "fixedValue": "0.7"
          },
          {
            "icon": "/assets/icons/melee-speed.webp",
            "label": "Vel. ataque",
            "fixedValue": "2.3s"
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño mínimo",
            "baseValuesByTier": [
              385,
              440,
              495
            ],
            "customRate": 1.104
          },
          {
            "icon": "/assets/icons/melee-attack.webp",
            "label": "Daño máximo",
            "baseValuesByTier": [
              495,
              550,
              605
            ],
            "customRate": 1.104
          }
        ]
      },
      {
        "id": "momias-passive-1",
        "name": "Fuerza mágica",
        "kind": "passive",
        "icon": "/assets/towers/momias/passive-1.webp",
        "description": "5% aumento del daño a las torres mágicas.",
        "stats": []
      },
      {
        "id": "momias-passive-2",
        "name": "Explosión Mágica",
        "kind": "passive",
        "icon": "/assets/towers/momias/passive-2.webp",
        "description": "5% aumento del daño de habilidades de torres mágicas.",
        "stats": []
      }
    ]
  },
  {
    "id": "genio",
    "baseName": "Dominios del Genio",
    "rarity": "legendary",
    "recordedAtCardLevel": 1,
    "tier": "A",
    "category": "artillery",
    "levels": [
      {
        "level": 1,
        "name": "Dominios del Genio Nivel 1",
        "image": "/assets/towers/genio/tier-1.webp",
        "cost": 130,
        "atkSpeed": 2,
        "minDmg": 198,
        "maxDmg": 275,
        "isAreaDamage": true,
        "damageType": "Artillería / Mágico",
        "range": 160,
        "areaEffect": 80
      },
      {
        "level": 2,
        "name": "Dominios del Genio Nivel 2",
        "image": "/assets/towers/genio/tier-2.webp",
        "cost": 225,
        "atkSpeed": 1.9,
        "minDmg": 286,
        "maxDmg": 385,
        "isAreaDamage": true,
        "damageType": "Artillería / Mágico",
        "range": 165,
        "areaEffect": 80
      },
      {
        "level": 3,
        "name": "Dominios del Genio Nivel 3",
        "image": "/assets/towers/genio/tier-3.webp",
        "cost": 300,
        "atkSpeed": 1.8,
        "minDmg": 396,
        "maxDmg": 440,
        "isAreaDamage": true,
        "damageType": "Artillería / Mágico",
        "range": 170,
        "areaEffect": 80
      }
    ],
    "skills": [
      {
        "id": "genie-toll",
        "name": "Peaje del Genio",
        "kind": "skill",
        "icon": "/assets/towers/genio/skill-1.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/range.webp",
            "label": "Alcance",
            "fixedValuesByTier": [
              "160",
              "165",
              "170"
            ]
          },
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Oro extra",
            "baseValuesByTier": [
              4,
              14,
              19
            ],
            "linearStep": 1,
            "decimals": 0,
            "suffix": "%"
          },
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Oro mínimo",
            "fixedValue": "50"
          }
        ]
      },
      {
        "id": "ember-wish",
        "name": "Deseo de Brasas",
        "kind": "skill",
        "icon": "/assets/towers/genio/skill-2.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "150"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DOT mín",
            "baseValue": 77,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/dot.webp",
            "label": "DOT máx",
            "baseValue": 99,
            "curve": "damage15"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "10s"
          }
        ]
      },
      {
        "id": "hello-goodbye",
        "name": "Hola, Adiós",
        "kind": "skill",
        "icon": "/assets/towers/genio/skill-3.webp",
        "unlockNote": "Nivel 3",
        "stats": [
          {
            "icon": "/assets/icons/cost.webp",
            "label": "Costo",
            "fixedValue": "170"
          },
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "baseValue": 26,
            "linearStep": -0.5,
            "decimals": 0,
            "suffix": "s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValue": "2"
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración",
            "fixedValue": "10s"
          }
        ]
      },
      {
        "id": "miraculous-wonders",
        "name": "Maravillas Milagrosas",
        "kind": "skill",
        "icon": "/assets/towers/genio/skill-4.webp",
        "scalesWithTowerTier": true,
        "stats": [
          {
            "icon": "/assets/icons/duration.webp",
            "label": "Cooldown",
            "baseValuesByTier": [
              37,
              35,
              33
            ],
            "linearStep": -0.5,
            "decimals": 0,
            "suffix": "s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Torres afectadas",
            "fixedValuesByTier": [
              "1",
              "1",
              "2"
            ]
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración (torres)",
            "baseValuesByTier": [
              2.7,
              2.7,
              3.7
            ],
            "linearStep": 0.05,
            "decimals": 1,
            "suffix": "s"
          },
          {
            "icon": "/assets/icons/unit-count.webp",
            "label": "Unid. afectadas",
            "fixedValuesByTier": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "icon": "/assets/icons/cooldown.webp",
            "label": "Duración (unidades)",
            "baseValuesByTier": [
              1.7,
              2.7,
              3.7
            ],
            "linearStep": 0.05,
            "decimals": 1,
            "suffix": "s"
          }
        ]
      },
      {
        "id": "genio-passive-1",
        "name": "Pulso de Aguja",
        "kind": "passive",
        "icon": "/assets/towers/genio/passive-1.webp",
        "description": "4% disminución en los tiempos de reutilización de habilidades de todas las torres.",
        "stats": []
      },
      {
        "id": "genio-passive-2",
        "name": "Revivir Heroico",
        "kind": "passive",
        "icon": "/assets/towers/genio/passive-2.webp",
        "description": "6% disminución del tiempo de reaparición del héroe.",
        "stats": []
      }
    ]
  }
];
