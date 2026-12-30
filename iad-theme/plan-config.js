// Mini-plan : position (x, y) sur l'image, offset = degrés à ajouter au yaw Marzipano (0 = haut du plan).
window.PLAN_CONFIG = {
 "floors": {
  "int": {
   "label": "Plan · Intérieur",
   "short": "Intérieur",
   "image": "iad-theme/plan-interieur.png",
   "width": 336.7,
   "height": 561.7
  },
  "ext": {
   "label": "Plan · Extérieur",
   "short": "Extérieur",
   "image": "iad-theme/plan-exterieur.png",
   "width": 315.0,
   "height": 586.7
  }
 },
 "scenes": {
  "0-entree-salon": {
   "floor": "int",
   "x": 109.7,
   "y": 461.0,
   "offset": 137.4
  },
  "1-salon": {
   "floor": "int",
   "x": 197.7,
   "y": 386.0,
   "offset": -176.9
  },
  "3-cuisine": {
   "floor": "int",
   "x": 85.3,
   "y": 373.7,
   "offset": 85.0
  },
  "4-couloir": {
   "floor": "int",
   "x": 167.7,
   "y": 219.3,
   "offset": 82.7
  },
  "5-buanderie": {
   "floor": "int",
   "x": 109.0,
   "y": 282.7,
   "offset": 1.4
  },
  "6-chambre1": {
   "floor": "int",
   "x": 245.7,
   "y": 153.0,
   "offset": -179.2
  },
  "7-sdb1": {
   "floor": "int",
   "x": 220.0,
   "y": 75.7,
   "offset": 86.5
  },
  "8-dressing1": {
   "floor": "int",
   "x": 277.3,
   "y": 79.7,
   "offset": 90.6
  },
  "9-bureau": {
   "floor": "int",
   "x": 84.7,
   "y": 185.0,
   "offset": -56.7
  },
  "10-chambre2": {
   "floor": "int",
   "x": 86.7,
   "y": 96.7,
   "offset": 39.7
  },
  "11-sdb2": {
   "floor": "int",
   "x": 161.3,
   "y": 90.0,
   "offset": 86.5
  },
  "2-terrasse": {
   "floor": "ext",
   "x": 127.8,
   "y": 373.5,
   "offset": -91.6
  },
  "12-ext-entree": {
   "floor": "ext",
   "x": 52.7,
   "y": 398.0,
   "offset": 87.1
  },
  "13-ext-terrasse": {
   "floor": "ext",
   "x": 149.5,
   "y": 453.2,
   "offset": -94
  },
  "14-ext-cot1": {
   "floor": "ext",
   "x": 216.3,
   "y": 289.5,
   "offset": 97.6
  },
  "15-ext-arriere": {
   "floor": "ext",
   "x": 36.8,
   "y": 43.7,
   "offset": -112.6
  },
  "16-ext-cot2": {
   "floor": "ext",
   "x": 230.8,
   "y": 65.0,
   "offset": -14.2
  }
 }
};
