(function () {
  "use strict";
  var store = window.LAUNDRY_WAITING_ROOM_DATA.stores.find(function (entry) { return entry.id === 'kyoto-laundry-cafe'; });
  store.works = [
  {
    "id": "kyoto-laundry-cafe-20261206-gas-meter",
    "locationId": "gas-meter",
    "number": 1,
    "title": "ガスメーターの1ヵ月",
    "images": [
      {
        "src": "assets/laundry/dec06-gas-meter-photo-1.webp",
        "alt": "ガスメーターの1ヵ月が生まれた場所の写真 1",
        "width": 1500,
        "height": 1125
      }
    ],
    "manuscripts": [
      {
        "src": "assets/laundry/dec06-gas-meter-scan-1.webp",
        "width": 1896,
        "height": 2100
      }
    ],
    "mapLink": "https://www.google.com/maps/search/?api=1&query=35.00656,135.733223"
  },
  {
    "id": "kyoto-laundry-cafe-20261206-antenna",
    "locationId": "antenna",
    "number": 2,
    "title": "静かな多忙",
    "images": [
      {
        "src": "assets/laundry/dec06-antenna-photo-1.webp",
        "alt": "静かな多忙が生まれた場所の写真 1",
        "width": 1500,
        "height": 1125
      },
      {
        "src": "assets/laundry/dec06-antenna-photo-2.webp",
        "alt": "静かな多忙が生まれた場所の写真 2",
        "width": 1500,
        "height": 1125
      }
    ],
    "manuscripts": [
      {
        "src": "assets/laundry/dec06-antenna-scan-1.webp",
        "width": 1605,
        "height": 2100
      }
    ],
    "mapLink": "https://www.google.com/maps/search/?api=1&query=35.006837,135.733713"
  },
  {
    "id": "kyoto-laundry-cafe-20261206-waiting",
    "locationId": "waiting",
    "number": 3,
    "title": "待ちぼうけ",
    "images": [
      {
        "src": "assets/laundry/dec06-waiting-photo-1.webp",
        "alt": "待ちぼうけが生まれた場所の写真 1",
        "width": 1500,
        "height": 1125
      },
      {
        "src": "assets/laundry/dec06-waiting-photo-2.webp",
        "alt": "待ちぼうけが生まれた場所の写真 2",
        "width": 1500,
        "height": 1125
      }
    ],
    "manuscripts": [
      {
        "src": "assets/laundry/dec06-waiting-scan-1.webp",
        "width": 1624,
        "height": 2100
      },
      {
        "src": "assets/laundry/dec06-waiting-scan-2.webp",
        "width": 2100,
        "height": 2009
      }
    ],
    "mapLink": "https://www.google.com/maps/search/?api=1&query=35.005771,135.735012"
  },
  {
    "id": "kyoto-laundry-cafe-20261206-buy-waiting",
    "locationId": "buy-waiting",
    "number": 4,
    "title": "「待つ」買いませんか",
    "images": [
      {
        "src": "assets/laundry/dec06-buy-waiting-photo-1.webp",
        "alt": "「待つ」買いませんかが生まれた場所の写真 1",
        "width": 1500,
        "height": 1125
      },
      {
        "src": "assets/laundry/dec06-buy-waiting-photo-2.webp",
        "alt": "「待つ」買いませんかが生まれた場所の写真 2",
        "width": 1500,
        "height": 1125
      }
    ],
    "manuscripts": [
      {
        "src": "assets/laundry/dec06-buy-waiting-scan-1.webp",
        "width": 1729,
        "height": 2100
      }
    ],
    "mapLink": "https://www.google.com/maps/search/?api=1&query=35.005139,135.732636"
  },
  {
    "id": "kyoto-laundry-cafe-20261206-20xx",
    "locationId": "20xx",
    "number": 5,
    "title": "20XX年",
    "images": [
      {
        "src": "assets/laundry/dec06-20xx-photo-1.webp",
        "alt": "20XX年が生まれた場所の写真 1",
        "width": 1500,
        "height": 1125
      }
    ],
    "manuscripts": [
      {
        "src": "assets/laundry/dec06-20xx-scan-1.webp",
        "width": 2100,
        "height": 1685
      }
    ],
    "mapLink": "https://www.google.com/maps/search/?api=1&query=35.004432,135.732048"
  },
  {
    "id": "kyoto-laundry-cafe-20261206-bread",
    "locationId": "bread",
    "number": 6,
    "title": "パンの香り",
    "images": [
      {
        "src": "assets/laundry/dec06-bread-photo-1.webp",
        "alt": "パンの香りが生まれた場所の写真 1",
        "width": 1500,
        "height": 1125
      },
      {
        "src": "assets/laundry/dec06-bread-photo-2.webp",
        "alt": "パンの香りが生まれた場所の写真 2",
        "width": 1500,
        "height": 1125
      }
    ],
    "manuscripts": [
      {
        "src": "assets/laundry/dec06-bread-scan-1.webp",
        "width": 2100,
        "height": 1904
      }
    ],
    "mapLink": "https://www.google.com/maps/search/?api=1&query=35.003696,135.732727"
  },
  {
    "id": "kyoto-laundry-cafe-20261206-moon",
    "locationId": "moon",
    "number": 7,
    "title": "静夜思",
    "images": [
      {
        "src": "assets/laundry/dec06-moon-photo-1.webp",
        "alt": "静夜思が生まれた場所の写真 1",
        "width": 1500,
        "height": 1125
      },
      {
        "src": "assets/laundry/dec06-moon-photo-2.webp",
        "alt": "静夜思が生まれた場所の写真 2",
        "width": 1500,
        "height": 1125
      }
    ],
    "manuscripts": [
      {
        "src": "assets/laundry/dec06-moon-scan-1.webp",
        "width": 1718,
        "height": 1667
      }
    ],
    "mapLink": "https://www.google.com/maps/search/?api=1&query=35.000487,135.733427"
  }
];
  window.LAUNDRY_AREA_MAPS.maps[store.id] = {
  "title": "KYOTO LAUNDRY CAFEを中心とした半径500mの地図",
  "titleEn": "Map within 500 m of KYOTO LAUNDRY CAFE",
  "image": "assets/laundry/dec06-map-500m.webp",
  "locations": [
    {
      "id": "gas-meter",
      "x": 49.132,
      "y": 38.407
    },
    {
      "id": "antenna",
      "x": 53.388,
      "y": 35.47
    },
    {
      "id": "waiting",
      "x": 64.668,
      "y": 46.772
    },
    {
      "id": "buy-waiting",
      "x": 44.035,
      "y": 53.472
    },
    {
      "id": "20xx",
      "x": 38.929,
      "y": 60.968
    },
    {
      "id": "bread",
      "x": 44.825,
      "y": 68.771
    },
    {
      "id": "moon",
      "x": 50.815,
      "y": 97.612,
      "outside": {
        "ja": "範囲外・店から南へ約550m",
        "en": "Outside the map, about 550 m south"
      }
    }
  ],
  "venue": {
    "x": 50,
    "y": 50,
    "label": "KYOTO LAUNDRY CAFE"
  }
};
})();
