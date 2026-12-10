// Recomendaciones por rol basadas en las guías del Manual 1; las entradas con listas simples conservan sugerencias generales.
const BUILDER_TEAM_RECOMMENDATIONS = {
  "Pandia": {
    recommendations: [
      ["Pandia","Pickman","Thais","Vivian"],
      ["Pandia","Pickman","Thais","Nautila"],
      ["Pandia","Gtulu","Tulu","Caecus"],
      ["Pandia","Thais","Saya","Pickman"],
      ["Pandia","Thais","Caraboo","Pickman"],
      ["Pandia","Thais","Ogier: Oathbound","Pickman"]
    ],
    compatibilityTeams: [["Pandia","Faint","Thais","Pickman"]]
  },
  "Ramona: Bucle": {
    roles: {
      "Soporte": [
        ["Ramona: Timeworn","Murphy: Fauxborn","Pontos","Corposant"],
        ["Ramona: Timeworn","Ogier: Oathbound","Hameln","Doll: Inferno"],
        ["Ramona: Timeworn","Castor","Pollux","Horla"]
      ],
      "DPS": [
        ["Ramona: Timeworn","Ogier: Oathbound","Ryker","Hameln"],
        ["Ramona: Timeworn","Ogier: Oathbound","Thais","Leigh"],
        ["Ramona: Timeworn","Leigh","Thais","Saya"]
      ]
    },
    compatibilityTeams: [
      ["Ramona: Timeworn","Ogier: Oathbound","Hameln","Doll"],
      ["Ramona: Timeworn","Castor","Pollux","Horla"],
      ["Ramona: Timeworn","Ryker","Tawil","Ogier"],
      ["Ramona: Timeworn","Kathigu-Ra","Clementine","Horla"],
      ["Ramona: Timeworn","Lotan: Cetarchon","Ryker","Leigh"],
      ["Ramona: Timeworn","Doll: Inferno","Ogier","24"],
      ["Ramona: Timeworn","Doll","Ogier","24"]
    ]
  },
  "Ramona": {
    roles: {
      "Soporte": [
        ["Ramona","Lotan: Cetarchon","Ogier: Oathbound","Ryker"],
        ["Ramona","Caraboo","24","Leigh"],
        ["Ramona","Doll: Inferno","Nymphaea","Lily"]
      ],
      "DPS": [
        ["Ramona","Saya","Thais","Leigh"],
        ["Ramona","Pickman","Thais","Ogier: Oathbound"],
        ["Ramona","Nautila","Thais","Hameln"],
        ["Ramona","Doll: Inferno","24","Ogier"],
        ["Ramona","Doll","24","Ogier"]
      ]
    }
  },
  "Ramona: Timeworn": {
    roles: {
      "Soporte": [
        ["Ramona: Timeworn","Murphy: Fauxborn","Pontos","Corposant"],
        ["Ramona: Timeworn","Ogier: Oathbound","Hameln","Doll: Inferno"],
        ["Ramona: Timeworn","Castor","Pollux","Horla"]
      ],
      "DPS": [
        ["Ramona: Timeworn","Ogier: Oathbound","Ryker","Hameln"],
        ["Ramona: Timeworn","Ogier: Oathbound","Thais","Leigh"],
        ["Ramona: Timeworn","Leigh","Thais","Saya"]
      ]
    }
  },
  "Alva": {
    roles: {
      "Soporte": [
        ["Alva","Tulu: Godking","Murphy: Fauxborn","Pontos"],
        ["Alva","Nautila","Helot","Thais"],
        ["Alva","Helot","Salvador","Saya"]
      ],
      "DPS": [
        ["Alva","Thais","Saya","Salvador"],
        ["Alva","Thais","Helot","Nautila"],
        ["Alva","Thais","Helot","Ogier: Oathbound"]
      ]
    }
  },
  "Doll: Inferno": [["Gdoll","Thais","Nym","Xu"],["Gdoll","Xu","Lily","Nym"],["Gdoll","Xu","Caraboo","Agrippa"]],
  "Doll: Infierno": [["Gdoll","Thais","Nym","Xu"],["Gdoll","Xu","Lily","Nym"],["Gdoll","Xu","Caraboo","Agrippa"]],
  "Mouchette": {
    recommendations: [
      ["Mouchette","Helot","Thais","Faint"],
      ["Mouchette","Helot","Faint","Aigis"],
      ["Mouchette","Horla","Arachne","Glotan"]
    ],
    compatibilityTeams: [
      ["Mouchette","Saya","Thais","Helot"],
      ["Mouchette","Faint","Thais","Helot"],
      ["Mouchette","Casiah","Clementine","Horla"],
      ["Mouchette","Clementine","Arachne","Casiah"],
      ["Mouchette","Jenkin","Arachne","Alva"]
    ]
  },
  "Nymphaea": {
    roles: {
      "DPS": [
        ["Nymphaea","Doll: Inferno","Hameln","Ogier: Oathbound"],
        ["Nymphaea","Doll: Inferno","Lily","Hameln"],
        ["Nymphaea","Casiah","Ramona: Timeworn","Castor"]
      ],
      "Soporte": [["Nymphaea","Lily","Xu","Doll: Inferno"]]
    },
    compatibilityTeams: [
      ["Nymphaea","Doll: Inferno","Hameln","Ogier: Oathbound"],
      ["Nymphaea","Doll: Inferno","Lily","Hameln"],
      ["Nymphaea","Casiah","Ramona: Timeworn","Castor"],
      ["Nymphaea","Hameln","Pontos","Faros"],
      ["Nymphaea","Clementine","Arachne","Castor"]
    ]
  },
  "24": {
    recommendations: [
      ["24","Doll","Ogier","Ramona"],
      ["24","Ogier","Graomna","Gdoll"],
      ["24","Ogier","Tawil","Nautila"]
    ],
    compatibilityTeams: [
      ["24","Ramona","Doll","Ogier"],
      ["24","Ramona: Timeworn","Doll: Inferno","Ogier"],
      ["24","Doll","Doll: Inferno","Ramona"],
      ["24","Doll","Ogier","Tawil"],
      ["24","Ramona: Timeworn","Doll: Inferno","Ogier: Oathbound"],
      ["24","Ramona","Doll","Ogier: Oathbound"],
      ["24","Vivian","Tawil","Doll: Inferno"],
      ["24","Vivian","Tawil","Hameln"],
      ["24","Vivian","Tawil","Nautila"]
    ],
    aequorTeams: [
      ["24","Caecus","Doll: Inferno","Goliath"],
      ["24","Caecus","Goliath","Ramona"],
      ["24","Pontos","Doll: Inferno","Murphy: Fauxborn"],
      ["24","Murphy","Goliath","Pontos"],
      ["24","Tawil","Doll: Inferno","Pontos"]
    ],
    caroTeams: [
      ["24","Pickman","Caraboo","Ogier: Oathbound"],
      ["24","Caraboo","Thais","Ogier: Oathbound"],
      ["24","Leigh","Thais","Pickman"],
      ["24","Doll: Inferno","Tawil","Pickman"],
      ["24","Saya","Thais","Ryker"],
      ["24","Saya","Thais","Ogier: Oathbound"],
      ["24","Faint","Leigh","Ramona"],
      ["24","Salvador","Caraboo","Thais"],
      ["24","Caraboo","Pickman","Thais"],
      ["24","Saya","Thais","Pickman"]
    ],
    ultraTeams: [
      ["24","Doll: Inferno","Horla","Daffodil"],
      ["24","Horla","Arachne","Daffodil"]
    ],
    exalt12Teams: [
      ["24","Tawil","Doll: Inferno","Nautila"],
      ["24","Tawil","Doll: Inferno","Ramona: Timeworn"]
    ]
  },
  "Ryker": {
    roles: {
      "Soporte": [
        ["Ryker","Ramona: Timeworn","Tawil","Doll: Inferno"],
        ["Ryker","Kathigu-Ra","Horla","Clementine"],
        ["Ryker","Thais","Pickman","Doresain"],
        ["Ryker","Corposant","Hameln","Tulu"],
        ["Ryker","Corposant","Pontos","Murphy"],
        ["Ryker","Murphy: Fauxborn","Corposant","Aurita"]
      ],
      "DPS": [["Ryker","Saya","Thais","Pickman"]]
    },
    compatibilityTeams: [
      ["Ryker","Caraboo","Saya","Thais"],
      ["Ryker","Daffodil","Arachne","Clementine"],
      ["Ryker","Vivian","Ogier: Oathbound","Lotan: Cetarchon"],
      ["Ryker","Vivian","Ogier: Oathbound","Thais"],
      ["Ryker","Vivian","Castor","Pollux"],
      ["Ryker","Vivian","Jenkin","Arachne"]
    ]
  },
  "Hameln": {
    roles: {
      "Soporte": [
        ["Hameln","Ryker","Lotan: Cetarchon","Ogier: Oathbound"],
        ["Hameln","Doll: Inferno","Nymphaea","Xu"],
        ["Hameln","Doll: Inferno","Wanda","Arachne"]
      ],
      "DPS": [
        ["Hameln","Doll","Ramona: Timeworn","Ogier"],
        ["Hameln","Castor","Arachne","Horla"]
      ]
    }
  },
  "Tawil": {
    roles: {
      "Soporte": [
        ["Tawil","24","Doll: Inferno","Ogier"],
        ["Tawil","Tulu","Tulu: Godking","Miryam"]
      ],
      "DPS": [
        ["Tawil","Doll: Inferno","Hameln","Ryker"],
        ["Tawil","Karen","Ramona: Timeworn","Ryker"],
        ["Tawil","Ogier: Oathbound","Ramona: Timeworn","Ryker"]
      ]
    },
    compatibilityTeams: [
      ["Tawil","Doll: Inferno","Hameln","Ryker"],
      ["Tawil","Karen","Ramona: Timeworn","Ryker"],
      ["Tawil","Ogier: Oathbound","Ramona: Timeworn","Ryker"],
      ["Tawil","Karen","Ramona: Timeworn","Ogier"],
      ["Tawil","Vivian","Ryker","Ramona: Timeworn"],
      ["Tawil","Ryker","Thais","Pickman"],
      ["Tawil","Faint","Thais","Pickman"],
      ["Tawil","Caraboo","Thais","Pickman"],
      ["Tawil","Ogier: Oathbound","Thais","Pickman"],
      ["Tawil","Vivian","Thais","Pickman"],
      ["Tawil","Caecus","Goliath","Doll: Inferno"],
      ["Tawil","Caecus","Goliath","Hameln"],
      ["Tawil","Castor","Arachne","Hameln"],
      ["Tawil","Clementine","Arachne","Horla"],
      ["Tawil","Clementine","Arachne","Hameln"]
    ]
  },
  "Kathigu-Ra": {
    roles: {
      "DPS": [
        ["Kathigu-Ra","Ryker","Karen","Ramona: Timeworn"],
        ["Kathigu-Ra","Ryker","Doll: Inferno","Tawil"],
        ["Kathigu-Ra","Ryker","Pontos","Murphy: Fauxborn"],
        ["Kathigu-Ra","Ramona: Timeworn","Clementine","Horla"],
        ["Kathigu-Ra","Arachne","Clementine","Horla"],
        ["Kathigu-Ra","Aigis","Thais","Pickman"],
        ["Kathigu-Ra","Ogier: Oathbound","Thais","Pickman"],
        ["Kathigu-Ra","Ryker","Thais","Pickman"],
        ["Clementine","Kathigu-Ra","Horla","Winkle"]
      ],
      "Tanque": [
        ["Kathigu-Ra","Sorel","Thais","Pickman"],
        ["Kathigu-Ra","Helot","Helot: Catena","Thais"],
        ["Kathigu-Ra","Saya","Doresain","Thais"],
        ["Kathigu-Ra","Helot","Thais","Alva"],
        ["Kathigu-Ra","Leigh","Thais","Nymphaea"],
        ["Kathigu-Ra","Murphy: Fauxborn","Pontos","Caecus"],
        ["Kathigu-Ra","Corposant","Ryker","Pontos"],
        ["Kathigu-Ra","Castor","Jenkin","Arachne"],
        ["Kathigu-Ra","Clementine","Daffodil","Arachne"]
      ]
    },
    compatibilityTeams: [
      ["Kathigu-Ra","Ryker","Karen","Ramona: Timeworn"],
      ["Kathigu-Ra","Ryker","Doll: Inferno","Tawil"],
      ["Kathigu-Ra","Ryker","Pontos","Murphy: Fauxborn"],
      ["Kathigu-Ra","Ramona: Timeworn","Clementine","Horla"],
      ["Kathigu-Ra","Arachne","Clementine","Horla"]
    ]
  },
  "Ogier": {
    recommendations: [
      ["Ogier","Doresain","Saya","Thais"],
      ["Ogier","Glotan","Ryker","Faint"],
      ["Ogier","24","Tawil","Nautila"]
    ],
    compatibilityTeams: [
      ["Ogier","Thais","Doresain","Pickman"],
      ["Ogier","Mouchette","Helot","Faint"],
      ["Ogier","Lotan: Cetarchon","Hameln","Ryker"],
      ["Ogier","Tawil","Ryker","Karen"],
      ["Ogier","Corposant","Tulu","Hameln"]
    ]
  },
  "Lotan": {
    roles: {
      "DPS": [
        ["Lotan","Hameln","Alva","Ryker"],
        ["Lotan","Thais","Alva","Helot"],
        ["Lotan","Castor","Arachne","Clementine"]
      ],
      "Luchadora": [
        ["Lotan","Mouchette","Alva","Karen"],
        ["Lotan","Horla","Mouchette","Casiah"]
      ]
    },
    compatibilityTeams: [
      ["Lotan","Hameln","Alva","Ryker"],
      ["Lotan","Thais","Alva","Helot"],
      ["Lotan","Castor","Arachne","Clementine"],
      ["Lotan","Thais","Saya","Helot"],
      ["Lotan","Thais","Helot","Vivian"]
    ]
  },
  "Doll": {
    recommendations: [
      ["Doll","24","Ogier","Ramona"],
      ["Doll","24","Gdoll","Tawil"],
      ["Doll","24","Ogier","Gramona"]
    ],
    compatibilityTeams: [
      ["Doll","24","Ogier","Ramona"],
      ["Doll","24","Ogier","Ramona: Timeworn"],
      ["Doll","24","Doll: Inferno","Ramona"]
    ]
  },
  "Nautila": {
    recommendations: [
      ["Nautila","Wanda","Arachne","Horla"],
      ["Nautila","Caecus","Tulu","Gtulu"],
      ["Nautila","Daffodil","Vivian","Horla"]
    ],
    compatibilityTeams: [
      ["Alva","Nautila","Hameln","Ogier: Oathbound"],
      ["Alva","Nautila","Thais","Helot"],
      ["Sanga","Nautila","Murphy","Alva"],
      ["Corposant","Nautila","Murphy","Pontos"]
    ]
  },
  "Karen": {
    roles: {
      "Soporte": [
        ["Karen","Clementine","Horla","Kathigu-Ra"],
        ["Karen","Thais","Pickman","Kathigu-Ra"],
        ["Karen","Wanda","Hameln","Arachne"]
      ],
      "DPS": [["Karen","Xu","Lily","Doll: Inferno"]]
    },
    compatibilityTeams: [
      ["Karen","Wanda","Hameln","Arachne"],
      ["Karen","Ramona: Timeworn","Tawil","Ryker"],
      ["Karen","Ryker","Tawil","Ogier"],
      ["Karen","Daffodil","Arachne","Clementine"],
      ["Karen","Pollux","Castor","Clementine"]
    ]
  },
  "Lily": {
    recommendations: [
      ["Lily","Xu","Gdoll","Caraboo"],
      ["Lily","Agrippa","Saya","Xu"],
      ["Lily","Nym","Thais","Xu"]
    ],
    compatibilityTeams: [
      ["Lily","Doll: Inferno","24","Murphy"],
      ["Lily","Agrippa","Thais","Xu"],
      ["Lily","Faros","Murphy","Aurita"],
      ["Lily","Castor","Pollux","Clementine"],
      ["Lily","Liz","Ryker","Arachne"]
    ]
  },
  "Lotan: Cetarchon": {
    recommendations: [
      ["Glotan","Vivian","Gogier","Ryker"],
      ["Glotan","Thais","Leigh","Caraboo"],
      ["Glotan","Arachne","Mouchette","Horla"]
    ],
    compatibilityTeams: [
      ["Lotan: Cetarchon","Hameln","Casiah","Ogier: Oathbound"],
      ["Lotan: Cetarchon","Caraboo","Leigh","Thais"],
      ["Lotan: Cetarchon","Thais","Helot","Ogier: Oathbound"],
      ["Lotan: Cetarchon","Caraboo","Helot","Thais"],
      ["Lotan: Cetarchon","Saya","Thais","Hameln"]
    ]
  },
  "Ogier: Oathbound": {
    roles: {
      "Soporte": [
        ["Ogier: Oathbound","Vivian","Thais","Hameln"],
        ["Ogier: Oathbound","Arachne","Horla","Ryker"],
        ["Ogier: Oathbound","Doresain","Caraboo","Pickman"]
      ],
      "DPS": [
        ["Ogier: Oathbound","Arachne","Castor","Hameln"],
        ["Ogier: Oathbound","Arachne","Tawil","Hameln"],
        ["Ogier: Oathbound","Casiah","Hameln","Castor"]
      ]
    }
  },
  "Ogier: Juramentado": {
    roles: {
      "Soporte": [
        ["Ogier: Oathbound","Vivian","Thais","Hameln"],
        ["Ogier: Oathbound","Arachne","Horla","Ryker"],
        ["Ogier: Oathbound","Doresain","Caraboo","Pickman"]
      ],
      "DPS": [
        ["Ogier: Oathbound","Arachne","Castor","Hameln"],
        ["Ogier: Oathbound","Arachne","Tawil","Hameln"],
        ["Ogier: Oathbound","Casiah","Hameln","Castor"]
      ]
    }
  },
  "Vivian": [["Vivian","Daffodil","Arachne","Horla"],["Vivian","Glotan","Gogier","Ryker"],["Vivian","Uv","Thais","Saya"]],
  "Murphy: Fauxborn": {
    recommendations: [
      ["Thais","Gmurphy","Pickman","Goliath"],
      ["Gmurphy","Gtulu","Tulu","Miryam"],
      ["Gmurphy","Tulu","Miryam","Goliath"]
    ],
    compatibilityTeams: [
      ["Murphy: Fauxborn","Goliath","Miryam","Tulu"],
      ["Murphy: Fauxborn","Tulu","Miryam","Faros"],
      ["Murphy: Fauxborn","Vortice","Tulu","Miryam"],
      ["Murphy: Fauxborn","Murphy","Tulu","Caecus"],
      ["Murphy: Fauxborn","Corposant","Aurita","Saya"],
      ["Murphy: Fauxborn","Tulu: Godking","Tulu","Miryam"]
    ]
  },
  "Murphy: Falso nacido": [["Thais","Gmurphy","Pickman","Goliath"],["Gmurphy","Gtulu","Tulu","Miryam"],["Gmurphy","Tulu","Miryam","Goliath"]],
  "Faros": {
    recommendations: [
      ["Faros","Xu","Caraboo","Celeste"],
      ["Faros","Gtulu","Tulu","Gmurphy"],
      ["Faros","Gtulu","Tulu","Aurita"]
    ],
    compatibilityTeams: [
      ["Faros","Goliath","Murphy: Fauxborn","Miryam"],
      ["Faros","Miryam","Murphy: Fauxborn","Tulu"],
      ["Faros","Pontos","Tulu","Miryam"]
    ],
    compatibilityRoles: {
      "Veneno": [
        ["Faros","Doll: Inferno","Murphy: Fauxborn","Lily"],
        ["Faros","Doll: Inferno","24","Miryam"]
      ]
    }
  },
  "Corposant": {
    recommendations: [
      ["Corpo","Thais","Pickman","Saya"],
      ["Corpo","Aurita","Saya","Murphy"],
      ["Corpo","Pontos","Gmurphy","Celeste"]
    ],
    compatibilityTeams: [
      ["Corposant","Casiah","Aurita","Celeste"],
      ["Corposant","Tulu","Aurita","Murphy: Fauxborn"],
      ["Corposant","Tawil","Doll: Inferno","Murphy: Fauxborn"],
      ["Corposant","Thais","Saya","Aurita"]
    ]
  },
  "Vortice": {
    recommendations: [
      ["Vortice","Vivian","Pontos","Gmurphy"],
      ["Vortice","Saya","Murphy","Thais"],
      ["Vortice","Tawil","Tulu","Gtulu"]
    ],
    compatibilityTeams: [
      ["Vortice","Murphy: Fauxborn","Miryam","Tulu"],
      ["Vortice","Doll: Inferno","Tulu","Murphy"],
      ["Vortice","Saya","Tulu","Miryam"],
      ["Vortice","Pontos","Tulu","Doll: Inferno"]
    ]
  },
  "Caecus": {
    recommendations: [
      ["Caecus","Arachne","Wanda","Horla"],
      ["Caecus","Gtulu","Tulu","Wanda"],
      ["Caecus","Tawil","Hameln","Ryker"]
    ],
    compatibilityTeams: [
      ["Caecus","Pontos","Wanda","Horla"],
      ["Caecus","Tulu","Arachne","Horla"],
      ["Caecus","Murphy: Fauxborn","Tulu","Saya"],
      ["Caecus","Arachne","Wanda","Horla"]
    ]
  },
  "Goliath": {
    recommendations: [
      ["Goliat","Gtulu","Tulu","Miryam"],
      ["Goliat","Gmurphy","Tulu","Miryam"],
      ["Goliat","Thais","Corpo","Saya"]
    ],
    compatibilityTeams: [
      ["Goliath","Tulu: Godking","Murphy: Fauxborn","Miryam"],
      ["Goliath","Tulu","Murphy: Fauxborn","Faros"],
      ["Goliath","Murphy: Fauxborn","Saya","Caecus"],
      ["Goliath","Caraboo","Thais","Helot"],
      ["Goliath","Vortice","Miryam","Murphy: Fauxborn"]
    ]
  },
  "Miryam": {
    recommendations: [["Miryam","Gtulu","Tulu","Gmurphy"],["Miryam","Tulu","Goliat","Gmurphy"],["Miryam","Thais","Xu","Caraboo"]],
    compatibilityTeams: [
      ["Miryam","Tulu: Godking","Tulu","Murphy: Fauxborn"],
      ["Miryam","Faros","Goliath","Murphy: Fauxborn"],
      ["Miryam","Faros","Tulu","Doll: Inferno"],
      ["Miryam","Faros","24","Doll: Inferno"],
      ["Miryam","Lily","Hameln","Doll: Inferno"]
    ]
  },
  "Murphy": {
    recommendations: [["Murphy","Saya","Vortice","Thais"],["Murphy","Gmurphy","Tulu","Goliath"],["Murphy","Caecus","Wanda","Arachne"]],
    compatibilityTeams: [
      ["Murphy","Murphy: Fauxborn","Tulu","Miryam"],
      ["Murphy","Murphy: Fauxborn","Tulu: Godking","Miryam"],
      ["Murphy","Caecus","Tulu","Castor"],
      ["Murphy","Vortice","Saya","Thais"],
      ["Murphy","Agrippa","Faros","Thais"]
    ]
  },
  "Celeste": {
    recommendations: [["Celeste","Vortice","Tulu","Caecus"],["Celeste","Corpo","Pontos","Casiah"],["Celeste","Helot","Ghelot","Aigis"]],
    compatibilityTeams: [
      ["Celeste","Miryam","Tulu","Tulu: Godking"],
      ["Celeste","Pontos","Caecus","Tulu"],
      ["Celeste","Vortice","Murphy: Fauxborn","Miryam"],
      ["Celeste","Helot","Faint","Helot: Catena"],
      ["Celeste","Murphy: Fauxborn","Faros","Castor"]
    ]
  },
  "Aurita": {
    compatibilityTeams: [
      ["Aurita","Murphy: Fauxborn","Tulu","Tulu: Godking"],
      ["Aurita","Faros","Tulu","Doll: Inferno"],
      ["Aurita","Corposant","Saya","Murphy"],
      ["Aurita","Tulu","Tulu: Godking","Casiah"],
      ["Aurita","Celeste","Goliath","Tulu"],
      ["Aurita","Saya","Corposant","Celeste"],
      ["Aurita","Jenkin","Tulu: Godking","Celeste"],
      ["Aurita","Corposant","Pontos","Casiah"]
    ]
  },
  "Sanga": {
    recommendations: [["Sanga","Thais","Salvador","Saya"],["Sanga","Gtulu","Tulu","Gmurphy"],["Sanga","Alva","Hameln","Vivian"]],
    compatibilityTeams: [
      ["Sanga","Castor","Erica","Murphy: Fauxborn"],
      ["Sanga","Pontos","Caecus","Tulu"],
      ["Sanga","Caecus","Tulu: Godking","Tulu"],
      ["Sanga","Murphy","Doll: Inferno","Tulu"],
      ["Sanga","Horla","Arachne","Murphy"]
    ]
  },
  "Tulu": {
    recommendations: [["Tulu","Saya","Thais","Corpo"],["Tulu","Miryam","Gmurphy","Goliath"],["Tulu","Gtulu","Gmurphy","Miryam"]],
    compatibilityTeams: [
      ["Tulu","Tulu: Godking","Murphy: Fauxborn","Miryam"],
      ["Tulu","Goliath","Murphy: Fauxborn","Miryam"],
      ["Tulu","Goliath","Murphy: Fauxborn","Faros"],
      ["Tulu","Vortice","Murphy: Fauxborn","Tulu: Godking"]
    ]
  },
  "Tulu: Godking": {
    recommendations: [
      ["Tulu: Godking","Murphy: Fauxborn","Tulu","Miryam"],
      ["Tulu: Godking","Vortice","Tawil","Tulu"],
      ["Tulu: Godking","Faros","Tulu","Aurita"]
    ]
  },
  "Pontos": {
    recommendations: [["Pontos","Sorel","Thais","Saya"],["Pontos","Gmurphy","Corpo","Celeste"],["Pontos","Aurita","Saya","Gmurphy"]],
    compatibilityTeams: [
      ["Pontos","Caecus","Tulu","Doll: Inferno"],
      ["Pontos","Sorel","Thais","Saya"],
      ["Pontos","Tulu: Godking","Murphy: Fauxborn","Miryam"],
      ["Pontos","Corposant","Murphy: Fauxborn","Celeste"],
      ["Pontos","Aurita","Murphy: Fauxborn","Saya"]
    ]
  },
  "Thais": [["Thais","Mouchett","Helot","Faint"],["Thais","Liz","Xu","Arachne"],["Thais","Daffodil","Arachne","Castor"]],
  "Xu": {
    recommendations: [["Xu","Caraboo","Gdoll","Lily"],["Xu","Thais","Nym","Saya"],["Xu","Aurita","Faros","Faint"]],
    compatibilityTeams: [
      ["Xu","Doll: Inferno","Lily","Nymphaea"],
      ["Xu","Hameln","Thais","Nymphaea"],
      ["Xu","Doll: Inferno","Agrippa","Thais"],
      ["Xu","Liz","Arachne","Thais"],
      ["Xu","Liz","Clementine","Horla"],
      ["Xu","Faros","Aurita","Murphy"],
      ["Xu","Faros","Thais","Pickman"],
      ["Xu","Doll: Inferno","Karen","Lily"]
    ]
  },
  "Uv": [["Uv","Saya","Vivian","Thais"],["Uv","Faint","Thais","Ramona"],["Uv","Horla","Thais","Winkle"]],
  "Uvhash": {
    recommendations: [["Uv","Saya","Vivian","Thais"],["Uv","Faint","Thais","Ramona"],["Uv","Horla","Thais","Winkle"]],
    compatibilityTeams: [
      ["Uvhash","Winkle","Horla","Thais"],
      ["Uvhash","Winkle","Leigh","Horla"],
      ["Uvhash","Winkle","Faint","Thais"],
      ["Uvhash","Vivian","Sorel","Thais"],
      ["Uvhash","Vivian","Pickman","Thais"]
    ]
  },
  "Uvash": [["Uv","Saya","Vivian","Thais"],["Uv","Faint","Thais","Ramona"],["Uv","Horla","Thais","Winkle"]],
  "Pickman": {
    roles: {
      "Soporte": [
        ["Pickman","Murphy: Fauxborn","Thais","Murphy"],
        ["Pickman","Murphy: Fauxborn","Thais","Goliath"],
        ["Pickman","Ryker","Thais","Tawil"]
      ],
      "DPS": [
        ["Pickman","Arachne","Castor","Clementine"],
        ["Pickman","Thais","Ryker","Hameln"],
        ["Pickman","Arachne","Horla","Clementine"]
      ]
    },
    compatibilityTeams: [
      ["Pickman","Lotan: Cetarchon","Saya","Ryker"],
      ["Pickman","Pandia","Thais","Vivian"],
      ["Pickman","Pandia","Thais","Doll: Inferno"],
      ["Pickman","Arachne","Castor","Jenkin"],
      ["Pickman","Pollux","Castor","Thais"],
      ["Pickman","Sorel","Thais","Saya"],
      ["Pickman","Ogier: Oathbound","Salvador","Doresain"],
      ["Pickman","Vivian","Salvador","Doresain"],
      ["Pickman","Saya","Salvador","Doresain"]
    ]
  },
  "Sorel": {
    recommendations: [["Sorel","Pickman","Thais","Vivian"],["Sorel","Gtulu","Thais","Saya"],["Sorel","Saya","Thais","Pickman"]],
    compatibilityTeams: [
      ["Sorel","Thais","Pickman","Leigh"],
      ["Sorel","Thais","Pickman","Saya"],
      ["Sorel","Thais","Caraboo","Pickman"],
      ["Sorel","Thais","Pontos","Pickman"],
      ["Sorel","Leigh","Vivian","Thais"],
      ["Sorel","Pickman","Aigis","Thais"],
      ["Sorel","Pickman","Vivian","Thais"],
      ["Sorel","Caraboo","Vivian","Thais"],
      ["Sorel","Saya","Vivian","Thais"]
    ]
  },
  "Faint": {
    recommendations: [["Faint","Mouchette","Helot","Ramona"],["Faint","Glotan","Ryker","Saya"],["Faint","Caecus","Gtulu","Tulu"]],
    compatibilityTeams: [
      ["Faint","Helot","Mouchette","Ramona"],
      ["Faint","Helot","Mouchette","Thais"],
      ["Faint","Uvhash","Thais","Winkle"],
      ["Faint","Uvhash","Horla","Winkle"],
      ["Faint","Pickman","Sorel","Thais"]
    ]
  },
  "Doresain": {
    roles: {
      "DPS": [
        ["Doresain","Pickman","Saya","Thais"],
        ["Doresain","Vivian","Caraboo","Agrippa"],
        ["Doresain","Clementine","Pickman","Saya"]
      ],
      "Soporte": [
        ["Doresain","Saya","24","Thais"],
        ["Doresain","Uv","Pickman","Thais"],
        ["Doresain","Daffodil","Clementine","Castor"],
        ["Doresain","Aigis","Pollux","Castor"],
        ["Doresain","Tawil","Thais","Pickman"]
      ]
    }
  },
  "Salvador": {
    roles: {
      "Tanque": [
        ["Salvador","Doresain","Ryker","Pickman"],
        ["Salvador","Helot","Ramona","Faint"],
        ["Salvador","Aurita","Corposant","Saya"]
      ],
      "DPS": [
        ["Salvador","Vivian","Hameln","Ryker"],
        ["Salvador","Vivian","Thais","Doll: Inferno"],
        ["Salvador","Saya","Thais","Pickman"],
        ["Salvador","Saya","Thais","Ramona"],
        ["Salvador","Arachne","Thais","Castor"],
        ["Salvador","Clementine","Horla","Castor"]
      ]
    },
    compatibilityTeams: [
      ["Salvador","Lotan: Cetarchon","Ryker","Hameln"],
      ["Salvador","Tawil","Pickman","Thais"],
      ["Salvador","Ryker","Pickman","Doresain"],
      ["Salvador","Helot","Ramona","Vivian"],
      ["Salvador","Corposant","Pickman","Thais"]
    ]
  },
  "Helot: Catena": {
    recommendations: [["Catena","Helot","Thais","Aigis"],["Catena","Helot","Thais","Arachne"],["Catena","Aigis","Helot","Ryker"]],
    compatibilityTeams: [
      ["Helot: Catena","Hameln","Faint","Aigis"],
      ["Helot: Catena","Faint","Aigis","Thais"],
      ["Helot: Catena","Helot","Faint","Thais"],
      ["Helot: Catena","Helot","Pickman","Thais"],
      ["Helot: Catena","Helot","Arachne","Thais"],
      ["Helot: Catena","Helot","Celeste","Aigis"]
    ]
  },
  "Leigh": [["Leigh","Sorel","Pickman","Thais"],["Leigh","Glotan","Caraboo","Thais"],["Leigh","Caraboo","Doresain","Pickman"]],
  "Helot": {
    recommendations: [["Helot","Arachne","Horla","Thais"],["Helot","Vivian","Ramona","Faint"],["Helot","Glotan","Thais","Faint"]],
    compatibilityTeams: [
      ["Helot","Caraboo","Ogier: Oathbound","Ramona"],
      ["Helot","Hameln","Thais","Vivian"],
      ["Helot","Nautila","Vivian","Ryker"],
      ["Helot","Faint","Pickman","Thais"],
      ["Helot","Caraboo","Pickman","Thais"],
      ["Helot","Thais","Vivian","Ogier: Oathbound"],
      ["Helot","Ramona","Vivian","Ogier"],
      ["Helot","Saya","Thais","Doll: Inferno"]
    ]
  },
  "Aigis": {
    roles: {
      "Soporte": [
        ["Aigis","Pollux","Castor","Arachne"],
        ["Aigis","Mouchette","Glotan","Ryker"],
        ["Aigis","Doresain","Leigh","Faint"]
      ],
      "DPS": [
        ["Aigis","Caraboo","Pickman","Thais"],
        ["Aigis","Doll: Inferno","Saya","Thais"],
        ["Aigis","Doll: Inferno","Caraboo","Thais"],
        ["Aigis","Saya","Pickman","Thais"],
        ["Aigis","Caraboo","Vivian","Thais"]
      ]
    },
    compatibilityTeams: [
      ["Aigis","Lotan: Cetarchon","Ryker","Hameln"],
      ["Aigis","Pickman","Sorel","Faint"],
      ["Aigis","Hameln","Helot","Vivian"],
      ["Aigis","Hameln","Helot","Ogier: Oathbound"],
      ["Aigis","Mouchette","Helot","Faint"],
      ["Aigis","Doresain","Pickman","Salvador"]
    ]
  },
  "Agrippa": {
    roles: {
      "Tanque": [
        ["Agrippa","Xu","Caraboo","Thais"],
        ["Agrippa","Castor","Daffodil","Thais"],
        ["Agrippa","Saya","Thais","Sorel"]
      ],
      "DPS": [
        ["Agrippa","Thais","Xu","Doll: Inferno"],
        ["Agrippa","Thais","Xu","Ryker"],
        ["Agrippa","Arachne","Thais","Horla"],
        ["Agrippa","Arachne","Thais","Xu"],
        ["Agrippa","Arachne","Pickman","Xu"],
        ["Agrippa","Hameln","Xu","Lily"]
      ],
      "Veneno": [
        ["Agrippa","Xu","Thais","Caraboo"],
        ["Agrippa","Xu","Thais","Saya"],
        ["Agrippa","Doll: Inferno","Caraboo","Xu"],
        ["Agrippa","Ramona","Caraboo","Xu"],
        ["Agrippa","Doll: Inferno","Caraboo","Hameln"],
        ["Agrippa","Caraboo","Arachne","Xu"]
      ]
    },
    compatibilityTeams: [
      ["Agrippa","Lily","Nymphaea","Thais"],
      ["Agrippa","Liz","Xu","Thais"],
      ["Agrippa","Sanga","Saya","Thais"],
      ["Agrippa","Faint","Lotan: Cetarchon","Vivian"],
      ["Agrippa","Thais","Xu","Salvador"],
      ["Agrippa","Thais","Xu","Pickman"],
      ["Agrippa","Thais","Xu","Doll: Inferno"],
      ["Agrippa","Thais","Xu","Ryker"],
      ["Agrippa","Arachne","Thais","Horla"]
    ]
  },
  "Saya": {
    recommendations: [["Saya","Pollux","Castor","Aigis"],["Saya","Doresain","Pickman","Thais"],["Saya","Vortice","Murphy","Thais"]],
    compatibilityTeams: [
      ["Saya","Ryker","Caraboo","Ramona"],
      ["Saya","Sorel","Thais","Pickman"],
      ["Saya","Castor","Aigis","Pollux"],
      ["Saya","Ogier: Oathbound","Thais","Hameln"],
      ["Saya","Thais","Corposant","Pontos"],
      ["Saya","Lotan: Cetarchon","Ryker","Hameln"],
      ["Saya","Lotan: Cetarchon","Faint","Ryker"],
      ["Saya","Doresain","Salvador","Ryker"],
      ["Saya","Aigis","Thais","Doll: Inferno"]
    ]
  },
  "Caraboo": {
    roles: {
      "Soporte": [
        ["Caraboo","Agrippa","Xu","Gdoll"],
        ["Caraboo","Gmurphy","Gtulu","Tulu"],
        ["Caraboo","Sorel","Thais","Vivian"]
      ],
      "DPS": [
        ["Caraboo","Pontos","Pickman","Thais"],
        ["Caraboo","Saya","Pickman","Thais"],
        ["Caraboo","Faint","Vivian","Ryker"],
        ["Caraboo","Doll: Inferno","Vivian","Thais"],
        ["Caraboo","Salvador","Doll: Inferno","Thais"]
      ]
    },
    compatibilityTeams: [
      ["Caraboo","Pontos","Pickman","Thais"],
      ["Caraboo","Saya","Pickman","Thais"],
      ["Caraboo","Faint","Vivian","Ryker"],
      ["Caraboo","Doll: Inferno","Vivian","Thais"],
      ["Caraboo","Salvador","Doll: Inferno","Thais"],
      ["Caraboo","Horla","Clementine","Castor"],
      ["Caraboo","Arachne","Clementine","Thais"],
      ["Caraboo","Leigh","Faint","Vivian"],
      ["Caraboo","Ryker","Tawil","Vivian"]
    ]
  },
  "Arachne": [["Arachne","Pollux","Castor","Aigis"],["Arachne","Mouchette","Horla","Glotan"],["Arachne","Aurita","Gtulu","Tulu"]],
  "Erica": {
    recommendations: [["Erica","Castor","Jenki","Arachne"],["Erica","Horla","Alva","Arachne"],["Erica","Vivian","Daff","Horla"]],
    compatibilityTeams: [
      ["Erica","Castor","Jenkin","Arachne"],
      ["Erica","Castor","Pollux","Arachne"],
      ["Erica","Horla","Alva","Arachne"],
      ["Erica","Castor","Aigis","Pollux"],
      ["Erica","Vivian","Daffodil","Horla"],
      ["Erica","Vivian","Daffodil","Arachne"],
      ["Erica","Vivian","Lotan: Cetarchon","Ryker"],
      ["Erica","Corposant","Pontos","Casiah"]
    ]
  },
  "Castor": [["Castor","Pollux","Horla","Clemen"],["Castor","Jenkin","Horla","Vivian"],["Castor","Corpo","Tulu","Arachne"]],
  "Pollux": {
    recommendations: [["Pollux","Saya","Aigis","Castor"],["Pollux","Castor","Arachne","Vivian"],["Pollux","Castor","Thais","Horla"]],
    compatibilityTeams: [
      ["Pollux","Arachne","Horla","Castor"],
      ["Castor","Pollux","Clementine","Horla"],
      ["Castor","Pollux","Thais","Aigis"],
      ["Castor","Pollux","Thais","Pickman"],
      ["Castor","Pollux","Saya","Aigis"],
      ["Castor","Pollux","Arachne","Aigis"],
      ["Castor","Pollux","Hameln","Vivian"],
      ["Castor","Pollux","Ryker","Vivian"],
      ["Castor","Pollux","Arachne","Vivian"],
      ["Castor","Pollux","Pontos","Horla"]
    ]
  },
  "Daffodil": {
    recommendations: [["Daffodil","Horla","Arachne","Vivian"],["Daffodil","Ramona","Castor","Hameln"],["Daffodil","Xu","Castor","Arachne"]],
    compatibilityTeams: [
      ["Daffodil","Clementine","Arachne","Castor"],
      ["Daffodil","Hameln","Castor","Clementine"],
      ["Daffodil","Pickman","Thais","Faint"],
      ["Daffodil","Caraboo","Thais","Xu"],
      ["Daffodil","Arachne","Clementine","Xu"],
      ["Daffodil","Doll: Inferno","Arachne","Clementine"],
      ["Daffodil","Vivian","Ryker","Arachne"],
      ["Daffodil","Vivian","Horla","Arachne"],
      ["Daffodil","Vivian","Hameln","Castor"],
      ["Daffodil","Pontos","Clementine","Castor"]
    ]
  },
  "Tinct": {
    recommendations: [["Tinct","Hameln","Castor","Daff"],["Tinct","Doresain","Pickman","Thais"],["Tinct","Vivian","Glotan","Ryker"]],
    compatibilityTeams: [
      ["Tinct","Kathigu-Ra","Horla","Ryker"],
      ["Tinct","Lotan: Cetarchon","Vivian","Ryker"],
      ["Tinct","Hameln","Daffodil","Castor"],
      ["Tinct","Doresain","Pickman","Thais"],
      ["Tinct","Corposant","Pontos","Celeste"],
      ["Tinct","Vivian","Castor","Pollux"],
      ["Tinct","Aurita","Clementine","Murphy"],
      ["Tinct","Hameln","Vivian","Ogier: Oathbound"],
      ["Tinct","Hameln","Daffodil","Ogier: Oathbound"],
      ["Tinct","Hameln","Liz","Arachne"]
    ]
  },
  "Winkle": {
    recommendations: [["Winkle","Erica","Castor","Pollux"],["Winkle","Jenki","Horla","Castor"],["Winkle","Thais","Doresain","Thais"]],
    compatibilityTeams: [
      ["Winkle","Corposant","Pontos","Casiah"],
      ["Winkle","Jenkin","Arachne","Castor"],
      ["Winkle","Erica","Castor","Pollux"],
      ["Winkle","Uvhash","Thais","Horla"],
      ["Leigh","Uvhash","Thais","Winkle"],
      ["Doresain","Pickman","Thais","Winkle"],
      ["Winkle","Doll: Inferno","Horla","Lotan"]
    ]
  },
  "Jenkin": {
    roles: {
      "DPS": [
        ["Jenkin","Caraboo","Pickman","Thais"],
        ["Jenkin","Horla","Castor","Clementine"],
        ["Jenkin","Horla","Arachne","Castor"]
      ],
      "Soporte": [
        ["Jenkin","Caraboo","Pickman","Thais"],
        ["Jenkin","Doresain","Salvador","Clementine"],
        ["Jenkin","Lotan: Cetarchon","Arachne","Ogier"],
        ["Jenkin","Hameln","Daffodil","Ogier"]
      ]
    },
    compatibilityTeams: [
      ["Jenkin","Lotan: Cetarchon","Ogier: Oathbound","Horla"],
      ["Jenkin","Caraboo","Pickman","Thais"],
      ["Jenkin","Doresain","Salvador","Clementine"],
      ["Jenkin","Lotan: Cetarchon","Arachne","Ogier"],
      ["Jenkin","Hameln","Daffodil","Ogier"],
      ["Jenkin","Daffodil","Arachne","Castor"],
      ["Jenkin","Pollux","Arachne","Castor"],
      ["Jenkin","Vivian","Arachne","Ogier: Oathbound"],
      ["Jenkin","Corposant","Pontos","Casiah"],
      ["Jenkin","Tawil","Arachne","Horla"],
      ["Jenkin","Aurita","Caecus","Castor"],
      ["Jenkin","Vivian","Ogier","Hameln"],
      ["Jenkin","Arachne","Horla","Clementine"],
      ["Jenkin","Arachne","Vivian","Horla"],
      ["Jenkin","Vivian","Ogier","Horla"]
    ]
  },
  "Casiah": {
    recommendations: [["Casiah","Glotan","Arachne","Horla"],["Casiah","Mouchette","Horla","Clementine"],["Casiah","Pontos","Corpo","Celeste"]],
    compatibilityTeams: [
      ["Casiah","Lotan: Cetarchon","Ryker","Vivian"],
      ["Casiah","Lotan: Cetarchon","Arachne","Horla"],
      ["Casiah","Ogier: Oathbound","Arachne","Horla"],
      ["Casiah","Tawil","Arachne","Horla"]
    ]
  },
  "Clementine": {
    roles: {
      "Soporte": [
        ["Clemen","Kathigu-Ra","Horla","Vivian"],
        ["Clemen","Doresain","Pickman","Thais"],
        ["Clemen","Tawil","Arachne","Horla"]
      ],
      "DPS": [["Clementine","Arachne","Saya","Horla"]]
    }
  },
  "Liz": {
    recommendations: [["Liz","Clemen","Xu","Arachne"],["Liz","Xu","Horla","Arachne"],["Liz","Pickman","Horla","Thais"]],
    compatibilityTeams: [
      ["Liz","Clementine","Horla","Arachne"],
      ["Liz","Xu","Horla","Arachne"],
      ["Liz","Pickman","Thais","Xu"],
      ["Liz","Arachne","Thais","Xu"],
      ["Liz","Vivian","Ogier","Doll: Inferno"],
      ["Liz","Vivian","Ogier: Oathbound","Clementine"],
      ["Liz","Vivian","Arachne","Ryker"],
      ["Liz","Salvador","Aigis","Thais"],
      ["Liz","Caraboo","Xu","Thais"],
      ["Liz","Doll: Inferno","Clementine","Castor"]
    ]
  },
  "Horla": [["Horla","Glotan","Hameln","Ryker"],["Horla","Sorel","Saya","Thais"],["Horla","Pollux","Castor","Aigis"]],
  "Wanda": {
    roles: {
      "Tanque": [
        ["Wanda","Daff","Arachne","Horla"],
        ["Caecus","Wanda","Tulu","Gtulu"],
        ["Wanda","Gdoll","Horla","Hameln"]
      ],
      "DPS": [
        ["Wanda","Arachne","Doll: Inferno","Hameln"],
        ["Wanda","Ramona","Arachne","Doll: Inferno"],
        ["Wanda","Nautila","Arachne","Castor"]
      ]
    },
    compatibilityTeams: [
      ["Wanda","Daffodil","Arachne","Horla"],
      ["Wanda","Ramona","Arachne","Doll: Inferno"],
      ["Wanda","Nautila","Arachne","Castor"],
      ["Wanda","Saya","Arachne","Faint"],
      ["Wanda","Caecus","Tulu","Murphy"],
      ["Wanda","Caecus","Pontos","Murphy"],
      ["Wanda","Caecus","Castor","Arachne"],
      ["Wanda","Arachne","Doll: Inferno","Hameln"],
      ["Wanda","Murphy: Fauxborn","Caecus","Horla"],
      ["Wanda","Caecus","Clementine","Castor"]
    ]
  }
};
