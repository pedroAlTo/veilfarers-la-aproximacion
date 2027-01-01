define(['exports', './lang'], (function (exports, lang) { 'use strict';

  const LOOPS = {
   "adventurama": 117.8,
   "alien-abduction": 109.4,
   "alien-ice": 118.4,
   "android-army": 119.4,
   "assault-and-battery": 118.4,
   "awakening": 117.3,
   "brawler": 121.0,
   "clock": 39.2,
   "critical-conditions": 117.2,
   "cybernetic-organism": 116.6,
   "darkest-dawn": 107.6,
   "flight-risk": 113.9,
   "gridwalker": 116.1,
   "guerrilla-warfare": 117.2,
   "harmony-in-dissonance": 256.6,
   "high-seas-mutiny": 118.5,
   "louder-than-the-dark": 222.9,
   "louder-than-the-dark-instrumental": 227.9,
   "meteor-storm": 114.7,
   "monster-slayer": 118.6,
   "red-alert": 116.2,
   "robot-invasion": 116.5,
   "scourge": 116.9,
   "thunderhead": 116.7,
   "unimatrix-zero": 119.4
  }
  ;

  const LIST = {
  "shot": [["scratch_001",0.13,0.26,0.1,0.33]],
  "rattle": [["arma_ametralladora",0.13]],
  "battery": [["arma_ametralladora",0.4,0.8,0.42,0.04]],
  "laser": [[["laser2","laser3"],0.3,1.1,0,0.06]],
  "missile": [["thruster",0.22,1.5,0.5,0.12]],
  "arc": [[["scratch_002","scratch_003"],0.15,1.2,0,0.15]],
  "burst": [["boom",0.24,1.98,0.66,0.12]],
  "burst:egg": [["huevo_roto",0.5,1.05,0,0.16]],
  "burst:bolt": [[["scratch_004","scratch_005"],0.2,1.1,0,0.1]],
  "rail": [["laser4",0.5,0.6],["boom",0.43,1.46,1.26,0.12]],
  "slash": [[["minimize_003","maximize_003"],0.16,1.2,0,0.1]],
  "reflect": [["glass_001",0.2,1.3,0,0.1]],
  "glint": [["glass_001",0.13,1.7,0,0.07],["glass_005",0.08,1.35,0,0.07]],
  "dazzle": [["glass_004",0.26,1.15,0,0.1],["boom",0.2,2.2,0.9,0.1,0.06]],
  "pulsing": [["maximize_008",0.1,1.3]],
  "charged": [["scratch_001",0.2,2.17,0.05]],
  "flare": [["boom",0.26,1.6,0.8,0.1],["thruster",0.2,1.8,0.3]],
  "nova": [["boom",0.7,0.8],["thruster",0.4,0.7,1.2],["maximize_005",0.2,0.6]],
  "block": [["close_001",0.09,0.8,0,0.15]],
  "veiled": [["close_001",0.06,1.5,0,0.2]],
  "shield": [["glass_001",0.3,0.6],["minimize_005",0.2,0.8]],
  "recharge": [["maximize_007",0.16]],
  "hull": [["error_007",0.4,0.7],["error_006",0.3,0.6]],
  "crash": [["error_002",0.4,0.55,0,0.1]],
  "boom": [["boom",0.63,0.9,1.9,0.12]],
  "blast": [["boom",0.23,2.8,1.4,0.04]],
  "atom": [["boom",0.85,0.75]],
  "collapse": [["boom",0.75,0.7]],
  "burnt": [["boom",0.7,0.85]],
  "bubble": [["drop_004",0.16,1.4,0,0.3],["drop_002",0.12,1.9,0,0.3,0.07]],
  "over": [["jingle_hit15",0.7]],
  "revive": [["open_002",0.3,0.6],["jingle_hit10",0.35,1.12,0,0,0.2]],
  "win": [["jingle_hit10",0.45,0.9],["jingle_hit10",0.4,1.35,0,0,0.7]],
  "boss": [["over",0.6,1.5,1.6],["bong_001",0.5,0.7],["bong_001",0.5,0.7,0,0,0.4],["bong_001",0.5,0.55,0,0,0.8]],
  "activate": [["thruster",0.45,0.45,2.4],["maximize_006",0.3,0.5,0,0,0.3],["maximize_006",0.35,0.65,0,0,1.1]],
  "transform": [["boom",0.7,0.8]],
  "morph": [["maximize_006",0.35,0.3],["slime",0.35,0.45,0,0,0.2]],
  "seal": [["thruster",0.4,0.5,0.6]],
  "unseal": [["open_002",0.4,0.4],["thruster",0.25,0.4,0.8]],
  "impact": [["boom",1,0.7],["clank",0.7,0.6],["laser4",0.4,0.35,0,0.08,0.05]],
  "beams": [["laser4",0.4,0.4,0,0.05],["maximize_006",0.3,0.5]],
  "clank": [["clank",1,0.92],["boom",0.3,1.4,0.5]],
  "swoop": [["pasada_veloz",0.8,1,0,0.05]],
  "lancewarn": [["error_004",0.07,1.7]],
  "lance": [["laser4",0.22,0.75,0,0.08]],
  "trainwarn": [["bong_001",0.3,1.6,0.22],["bong_001",0.3,1.3,0.22,0,0.2],["bong_001",0.3,1.6,0.22,0,0.42],["bong_001",0.3,1.3,0.22,0,0.62],["bong_001",0.3,1.6,0.22,0,0.84],["bong_001",0.3,1.3,0.22,0,1.04],["thruster",0.12,0.7,1.35]],
  "train": [["pasada_veloz",0.95,0.8],["thruster",0.26,0.55,1.1]],
  "slam": [["boom",0.6,0.9,0.9],["error_006",0.35,0.45]],
  "lash": [["laser4",0.35,0.5,0,0.08],["boom",0.25,1.6,0.6]],
  "warn": [["error_004",0.14,1.5]],
  "exposed": [["maximize_009",0.25,0.9],["confirmation_001",0.18,1.5,0,0,0.1]],
  "trial": [["error_001",0.18,0.6],["error_001",0.18,0.5,0,0,0.16]],
  "mended": [["maximize_008",0.25,1.1]],
  "rewind": [["minimize_005",0.35,0.45],["minimize_006",0.3,0.7]],
  "gravity": [["minimize_006",0.3,0.35,0,0.05]],
  "called": [["question_003",0.12,1.4]],
  "beat": [["drop_003",0.5,0.35],["bong_001",0.35,0.45,0,0,0.02]],
  "gap": [["maximize_006",0.25,0.8]],
  "snap": [["error_006",0.5,0.45],["clank",0.35,1.3,0.3]],
  "ribs": [["scratch_004",0.35,0.35],["open_004",0.2,0.4]],
  "swallow": [["slime",0.7,0.4]],
  "inside": [["slime",0.35,0.28],["minimize_006",0.3,0.3]],
  "inside:hangar": [["close_002",0.3,0.45],["clank",0.3,0.7,0.4,0,0.35]],
  "retch": [["slime",0.6,0.5],["slime",0.5,0.35,0,0,0.5]],
  "spat": [["slime",0.5,0.6],["boom",0.45,1.1,0.8]],
  "drip": [["slime",0.08,1.7,0,0.2]],
  "drip:hit": [["slime",0.22,1.1,0,0.2]],
  "splash": [["slime",0.16,1.3,0,0.15]],
  "inked": [["slime",0.4,0.55]],
  "board": [["minimize_005",0.25,0.6],["drop_003",0.3,0.5,0,0,0.3]],
  "hangar": [["open_003",0.3,0.4],["thruster",0.2,0.5,1]],
  "launch": [["thruster",0.2,1.7,0.4]],
  "wake": [["over",0.7,0.8],["bong_001",0.5,0.5,0,0,1.1],["bong_001",0.5,0.45,0,0,2.2]],
  "beast": [["over",0.9,1],["slime",0.6,0.25,0,0,0.1],["boom",0.5,0.55,0,0,0.3]],
  "beastback": [["over",0.55,1.5,1.4],["slime",0.4,0.3]],
  "beastopen": [["glass_001",0.35,0.45],["boom",0.4,1.1,0.8],["confirmation_001",0.2,1.3,0,0,0.15]],
  "beastshut": [["close_002",0.35,0.45],["error_006",0.3,0.5]],
  "breath": [["thruster",0.35,0.36],["minimize_006",0.25,0.25,0,0,2.4],["maximize_006",0.35,0.25,0,0,4.6]],
  "inferno": [["thruster",0.75,0.6,1.8],["boom",0.4,0.7]],
  "fell": [["boom",0.45,1,0.9]],
  "ember": [["thruster",0.16,0.8,0.45,0.1]],
  "slain": [["boom",0.9,0.6],["boom",0.5,1,0,0,0.55],["over",0.5,0.7,0,0,0.3]],
  "uncover": [["boom",0.6,0.35],["open_002",0.35,0.4,0.15]],
  "crumble": [["scratch_001",0.26,0.5,0,0.15],["drop_003",0.2,0.4]],
  "fissure": [["golpe_roca",0.34,0.7,0,0.1],["scratch_001",0.24,0.4,0,0.2]],
  "severed": [["slime",0.3,0.8,0,0.15],["scratch_001",0.24,0.4,0,0.2]],
  "stalk": [["scratch_001",0.14,0.26,0,0.4]],
  "icecrack": [["glass_002",0.2,0.6],["scratch_001",0.16,0.5,0,0.2]],
  "loose": [["glass_003",0.24,0.5]],
  "shatter": [["glass_004",0.32,0.7,0,0.12],["glass_006",0.24,1,0,0.15,0.05]],
  "icecrack:lava": [["golpe_roca",0.3,0.8,0,0.12]],
  "loose:lava": [["golpe_roca",0.4,0.55]],
  "shatter:lava": [["exp_escombros",0.35,1.1,1.2,0.12],["golpe_roca",0.3,0.7,0,0.15]],
  "icecrack:rock": [["roca_rota",0.4,1.15,0.34,0.1]],
  "loose:rock": [["roca_rota",0.42,0.7,0,0.08]],
  "shatter:rock": [["roca_rota",0.75,1,0,0.12],["golpe_roca",0.2,0.6,0,0.15]],
  "throb": [["golpe_viscoso",0.5,0.45,0,0.08],["boom",0.34,0.5,0.7,0.06]],
  "scrapfall": [["golpe_viscoso",0.34,0.85,0,0.15]],
  "scrapfall:bone": [["golpe_roca",0.3,1.35,0,0.15],["golpe_viscoso",0.16,1.1,0,0.1]],
  "toothdown": [["golpe_viscoso",0.4,0.8,0,0.12]],
  "toothwarn": [["scratch_003",0.2,0.45,0,0.15]],
  "toothsnap": [["golpe_roca",0.45,1.25,0,0.1],["clank",0.25,0.7,0.4]],
  "clawaim": [["clank",0.22,1.7,0.3],["scratch_003",0.2,0.6,0,0.1,0.1]],
  "clawshot": [["thruster",0.3,1.5,0.5,0.1],["clank",0.35,1.05,0.5]],
  "clawgrab": [["clank",0.6,0.8,0.9],["close_002",0.3,0.5]],
  "clawmiss": [["golpe_roca",0.3,1.1,0,0.1],["clank",0.2,1.2,0.4]],
  "clawslip": [["clank",0.4,1.35,0.5],["open_004",0.25,0.7]],
  "clawslam": [["golpe_roca",0.5,0.7,0,0.1],["clank",0.3,0.6,0.5]],
  "magnetdown": [["maximize_008",0.16,0.5],["thruster",0.14,0.5,1.2]],
  "bale": [["exp_escombros",0.3,1.2,1,0.12],["scratch_001",0.24,0.5,0,0.15]],
  "rigwarn": [["scratch_003",0.16,0.5,0,0.15]],
  "clamp": [["clank",0.4,0.9,0.5],["close_002",0.2,0.6]],
  "clamp:plant": [["golpe_viscoso",0.32,1.1,0,0.12]],
  "blockfall": [["exp_escombros",0.32,1.1,1,0.12],["scratch_001",0.2,0.5,0,0.15]],
  "blockfall:vine": [["golpe_viscoso",0.32,0.9,0,0.12],["scratch_001",0.24,0.35,0,0.2]],
  "sprout": [["scratch_001",0.22,0.26,0,0.2],["golpe_viscoso",0.2,0.6]],
  "sting": [["thruster",0.4,1.4,0,0.1],["golpe_viscoso",0.25,1.3,0.12]],
  "spit": [["golpe_viscoso",0.22,1.6,0,0.15]],
  "columnwarn": [["thruster",0.12,1.7,0.6,0.1]],
  "roar": [["exp_grande",0.5,0.42,2.4,0.06],["thruster",0.32,0.3,2.2],["golpe_viscoso",0.3,0.3]],
  "growl": [["thruster",0.18,0.35,1.1,0.1],["golpe_viscoso",0.22,0.35]],
  "lunge": [["thruster",0.3,0.6,0.8,0.1],["exp_submarina",0.24,1.2,0.8]],
  "jaws": [["golpe_roca",0.5,0.8,0,0.1],["clank",0.28,0.6,0.5]],
  "bitten": [["golpe_viscoso",0.5,0.6],["exp_submarina",0.4,0.8,1.2]],
  "timebubble": [["slime",0.3,0.5],["maximize_006",0.15,0.5]],
  "pop": [["glass_001",0.24,0.7,0,0.1],["exp_submarina",0.2,1.6,0.7]],
  "stasis": [["minimize_009",0.35,0.35],["glass_004",0.2,0.4],["bong_001",0.24,0.5,0,0,0.15]],
  "current": [["thruster",0.24,1.6,0.7,0.1],["maximize_003",0.13,0.9]],
  "current:slow": [["thruster",0.2,0.6,0.8,0.1],["minimize_003",0.16,0.6]],
  "seacharge": [["thruster",0.3,0.5,2.2],["maximize_008",0.24,0.4],["arma_energia",0.2,0.4]],
  "seabreath": [["exp_grande",0.55,0.6,1.8],["laser4",0.35,0.3],["arma_energia",0.36,0.5],["thruster",0.42,0.5,1.5]],
  "column": [["laser4",0.3,0.5,0,0.1],["thruster",0.25,1.1,0.9]],
  "jetwarn": [["thruster",0.1,1.9,0.5,0.12]],
  "jet": [["thruster",0.24,0.9,0.9,0.1],["boom",0.12,1.5,0.7,0.1]],
  "door": [["open_002",0.28,0.5],["open_004",0.16,0.6]],
  "shut": [["close_002",0.24,0.6]],
  "locked": [["error_004",0.22,0.8]],
  "depart": [["thruster",0.32,1.1,1.2]],
  "jump": [["maximize_005",0.2,1.2]],
  "gate": [["open_003",0.3,0.45],["jingle_hit10",0.4,0.8,0,0,0.15]],
  "cross": [["maximize_005",0.35,0.5],["thruster",0.35,0.8,1.2]],
  "curtain": [["scratch_005",0.16,0.6],["close_001",0.14,0.7,0,0,0.22]],
  "event": [["question_004",0.3,1],["question_004",0.3,1.25,0,0,0.26]],
  "late": [["bong_001",0.6,0.5],["bong_001",0.6,0.4,0,0,0.5],["over",0.35,1.6,1.3]],
  "ambush": [["error_003",0.25,0.7],["error_003",0.25,0.7,0,0,0.35]],
  "beacon": [["confirmation_004",0.28,0.85],["confirmation_001",0.22,1.5,0,0,0.3]],
  "post": [["maximize_006",0.24,0.8],["confirmation_001",0.24,0.75,0,0,0.12]],
  "missiondone": [["jingle_hit10",0.4,1.12],["confirmation_004",0.2,1.2,0,0,0.3]],
  "capsule": [["confirmation_001",0.24]],
  "dropped": [["minimize_008",0.3]],
  "relay": [["question_003",0.17]],
  "lost": [["minimize_009",0.3,0.7],["minimize_008",0.35,0.7,0,0,0.2]],
  "mast": [["confirmation_001",0.24,1.2]],
  "fallen": [["boom",0.45,1.1,0.9],["minimize_008",0.3,0.7,0,0,0.1]],
  "probe": [["maximize_006",0.3]],
  "loaded": [["tick_004",0.35,0.7],["tick_004",0.35,0.7,0,0,0.16],["tick_004",0.35,0.7,0,0,0.32]],
  "courier": [["select_005",0.18,1.2],["select_005",0.18,1.5,0,0,0.12]],
  "rift": [["maximize_006",0.3,0.6],["scratch_004",0.18,0.7]],
  "pass": [["confirmation_004",0.26]],
  "signal": [["question_003",0.22,0.8],["question_003",0.18,0.8,0,0,0.55],["question_003",0.14,0.8,0,0,1.1]],
  "found": [["maximize_006",0.35,0.35],["maximize_005",0.15,0.4]],
  "unveil": [["jingle_hit10",0.45],["maximize_005",0.2,0.7],["confirmation_004",0.2,1.4,0,0,0.4]],
  "unveil:wreck": [["minimize_008",0.35,0.6],["error_003",0.15,0.5,0,0,0.3]],
  "xp": [["pluck_002",0.07]],
  "item": [["confirmation_002",0.17]],
  "item:credit": [["jingle_steel00",0.2,1,0,0.03]],
  "token": [["jingle_steel00",0.24,0.76,0,0.03],["glass_001",0.1,0.9]],
  "cores": [["glass_001",0.18,1.2],["glass_005",0.16,1.5,0,0,0.07]],
  "supplies": [["confirmation_003",0.13]],
  "levelup": [["jingle_hit10",0.4]],
  "levelup:diamond": [["jingle_hit10",0.45,1.2],["confirmation_004",0.2,1.5,0,0,0.35]],
  "land:0": [["confirmation_001",0.2]],
  "land:1": [["confirmation_001",0.22,1.2]],
  "land:2": [["confirmation_004",0.24]],
  "land:3": [["confirmation_004",0.28,1.25],["glass_004",0.12,1,0,0,0.1]],
  "melt": [["maximize_006",0.35,0.28],["maximize_005",0.15,0.4,0,0,0.3]],
  "fusion": [["boom",0.35,1.2,1],["jingle_hit10",0.4,1.06,0,0,0.08]],
  "piece": [["confirmation_002",0.22,1.12]],
  "pieceoff": [["minimize_006",0.3]],
  "click": [["ui_click3",0.3]],
  "hover": [["ui_rollover2",0.1,1,0,0.04]],
  "back": [["ui_click4",0.24,0.85]],
  "toggle": [["ui_switch2",0.3]],
  "nope": [["ui_switch33",0.22,0.8]],
  "spin": [["premio_ruleta",0.5]],
  "spin:rare": [["premio_especial",0.6]],
  "perk": [["ui_switch33",0.25,1.2],["confirmation_004",0.25,1.12,0,0,0.06]],
  "sounded": [["bong_001",0.1,2.6],["glass_005",0.07,1.5,0,0,0.12]],
  "ring": [["com_vibracion",0.12]],
  "pickup": [["open_001",0.2,1.2]],
  "visor": [["maximize_006",0.05,1.2]],
  "link": [["com_estatica",0.1,1,0.5,0.06]],
  "unlink": [["com_estatica",0.07,1.25,0.26,0.06]],
  "cut": [["com_estatica",0.2,0.9,1.1]],
  "thud": [["golpe_roca",0.4,0.62],["boom",0.2,0.6]],
  "blackout": [["minimize_005",0.5,0.4],["over",0.4,0.6,2]],
  "hum": [["thruster",0.32,0.5],["maximize_005",0.16,0.6]],
  "open": [["boom",0.3,0.8,1.2],["maximize_005",0.2,0.8,0,0,0.1]],
  "lampout": [["glass_002",0.4,0.6],["exp_escombros",0.35,1.1],["minimize_005",0.3,0.5,0,0,0.2]],
  "sigh": [["exp_grande",0.26,0.9,0.9],["laser4",0.17,0.45],["thruster",0.22,0.75,0.8]],
  "letter:hero": [["letra_cuarto",0.085,1]],
  "letter:heroine": [["letra_cuarto",0.075,1.42]],
  "letter:synthetic": [["letra_cuadrada",0.06,0.94]],
  "letter:kryx": [["letra_cuadrada",0.1,0.5]],
  "letter:kryllian": [["letra_triangulo",0.13,1.9]],
  "letter:pilot": [["letra_triangulo",0.17,0.84]],
  "letter:rift-spinner": [["letra_pulso",0.06,0.75],["letra_triangulo",0.07,1.5,0,0,0.018]],
  "letter:captain": [["letra_cuadrada",0.085,0.67]],
  "letter:contact": [["letra_triangulo",0.13,1.34],["letra_pulso",0.02,2.68]],
  "letter:corsair": [["letra_pulso",0.095,0.6]],
  "letter:devourer": [["letra_ruido",0.05,0.45,0,0.12]],
  "letter:machine": [["letra_ruido",0.045,1.1]],
  "letter:bloomstrider": [["letra_triangulo",0.15,1.05]],
  "letter:valerius": [["letra_pulso",0.07,1.2]],
  "letter:joric": [["letra_cuarto",0.095,0.72]],
  "letter:celestiari": [["letra_triangulo",0.1,2.3]],
  "letter:lisa-park": [["letra_cuarto",0.08,1.22]],
  "letter:amaranth": [["letra_pulso",0.08,0.92]],
  "letter:kurogane": [["letra_cuadrada",0.075,0.8]],
  "letter:kaelen": [["letra_cuarto",0.08,1.1]],
  "letter:ethereal": [["letra_triangulo",0.11,1.6],["letra_pulso",0.015,2.9]],
  "letter:solari": [["letra_cuarto",0.1,0.6]],
  "letter:volkov": [["letra_cuadrada",0.11,0.42]],
  "letter:nyx": [["letra_pulso",0.055,1.5]],
  "letter:celestia": [["letra_triangulo",0.13,1],["letra_triangulo",0.05,2,0,0,0.02]],
  "letter:thornbind": [["letra_triangulo",0.13,0.62],["letra_ruido",0.025,0.8]],
  "shower": [["slime",0.26,1.35,0,0.1],["glass_001",0.12,1.5]],
  "burn": [["thruster",0.5,0.6,1.4],["exp_submarina",0.3,0.8,1.2],["minimize_005",0.25,0.45,0,0,0.3]],
  "dawn": [["bong_001",0.34,0.42],["maximize_005",0.14,0.4,0,0,0.4]],
  "kettle": [["hist_tetera",0.3,1]],
  "knock": [["golpe_roca",0.3,0.9],["golpe_roca",0.26,0.93,0,0,0.36],["golpe_roca",0.3,0.88,0,0,0.72]],
  "lull": [["hist_tarareo",0.24,1]],
  "dial": [["hist_telefono",0.1,1]],
  "help": [["maximize_007",0.22,1.05],["glass_002",0.07,1.5,0,0,0.12]],
  "crowd": [["hist_multitud",0.34,1]],
  "gift": [["maximize_007",0.3,0.7],["glass_002",0.1,1.2,0,0,0.2]],
  "beastby": [["thruster",0.6,0.3,0],["exp_submarina",0.4,0.45,0,0,0.4]]
  }
  ;

  // Which theme sounds in each place. The files are in src/sound/music; loops.json (scripts/sound.py) says where each one starts again.
  // Sci-Fi Action is for the places and Epic Adventure for the bosses, as the author asked.
  // The game opens with a song of the author's, without its words; the story ends with that song, sung, for whoever flew it with the brother, and with another one for whoever did with the sister. Between two moments of a run (`INTERLUDE`) the one that sounds has no words: there is something to read there.
  exports.MENU = 'louder-than-the-dark-instrumental'; exports.CREDITS_KAI = 'louder-than-the-dark'; exports.CREDITS_JUNO = 'harmony-in-dissonance'; exports.INTERLUDE = 'alien-abduction'; exports.HUNT = 'unimatrix-zero'; exports.CLOCK = 'clock';
  const PLACES = {
    threshold: 'robot-invasion', belt: 'flight-risk', eater: 'cybernetic-organism', storm: 'critical-conditions', graveyard: 'assault-and-battery', hollow: 'alien-ice', forge: 'android-army', maw: 'cybernetic-organism',
    garden: 'flight-risk', hive: 'red-alert', reef: 'alien-ice', temple: 'gridwalker', datavault: 'gridwalker', vault: 'gridwalker', hour: 'alien-ice', cradle: 'cybernetic-organism', throat: 'red-alert',
  };
  // The side-scrolling stages, each one by its boss.
  const CURRENTS = {
    harvester: 'flight-risk', oldshaft: 'assault-and-battery', gorger: 'cybernetic-organism', oracle: 'red-alert', observatory: 'alien-ice', crucible: 'android-army',
    nightbloom: 'critical-conditions', orrery: 'gridwalker', mandible: 'red-alert', archivist: 'robot-invasion', hydros: 'alien-ice', shellback: 'alien-ice', turbine: 'critical-conditions', ventricle: 'cybernetic-organism', blockade: 'gridwalker', reliquary: 'critical-conditions',
  };
  const DUELS = {
    bastion: 'brawler', kryx: 'guerrilla-warfare', quebranta: 'thunderhead', goliath: 'guerrilla-warfare', sistole: 'scourge', titan: 'monster-slayer', kraken: 'high-seas-mutiny', vespera: 'darkest-dawn', sentinel: 'awakening',
    almirante: 'high-seas-mutiny', colossus: 'brawler', boreal: 'thunderhead', quartz: 'awakening', caldera: 'meteor-storm', engine: 'meteor-storm', heart: 'darkest-dawn', dionea: 'scourge', vespa: 'adventurama', fosa: 'monster-slayer', meridiano: 'awakening',
    harvester: 'guerrilla-warfare', oldshaft: 'brawler', gorger: 'monster-slayer', oracle: 'darkest-dawn', observatory: 'thunderhead', crucible: 'meteor-storm', nightbloom: 'scourge', orrery: 'awakening', mandible: 'adventurama', archivist: 'guerrilla-warfare', hydros: 'high-seas-mutiny', shellback: 'high-seas-mutiny', turbine: 'adventurama', ventricle: 'scourge', blockade: 'guerrilla-warfare', reliquary: 'darkest-dawn',
  };
  // The last minute before the Devourer, by the seconds left: the music dies away, silence, a clock, and its theme.
  const DREAD = { fade: 60, silence: 50, clock: 30, theme: 10 };
  // Other themes for some of those places, by `MENU`, `places/belt`…; without them, the ones above.
  const GROUPS = { places: PLACES, currents: CURRENTS, duels: DUELS }, WAS = { MENU: exports.MENU, CREDITS_KAI: exports.CREDITS_KAI, CREDITS_JUNO: exports.CREDITS_JUNO, INTERLUDE: exports.INTERLUDE, HUNT: exports.HUNT, CLOCK: exports.CLOCK }; for (const g in GROUPS) for (const k in GROUPS[g]) WAS[`${g}/${k}`] = GROUPS[g][k];
  function retune(more = {}) { const now = { ...WAS, ...more }; exports.MENU = now.MENU; exports.CREDITS_KAI = now.CREDITS_KAI; exports.CREDITS_JUNO = now.CREDITS_JUNO; exports.INTERLUDE = now.INTERLUDE; exports.HUNT = now.HUNT; exports.CLOCK = now.CLOCK; for (const g in GROUPS) for (const k in GROUPS[g]) GROUPS[g][k] = now[`${g}/${k}`]; }

  // The regions, in no order: which ones follow each other is in routes.js. To add one, write it at the end of the list.
  //   `at`: steps of the run where a portal may lead to it (0 is the first region). Without it, only a secret way does.
  //   `crowd` and the strength of its boss depend on the step, not on the region (routes.js).
  //   `mix`: who lives there: [weight, threat from which it appears]. `rush`: who comes in a swarm.
  //   `guns`: what waits on floors, on ceilings, floating, and what explodes. `beam`: colour of its lasers.
  //   `stuff`: material (0 steel, 1 rock, 2 rusty wreck, 3 Veil crystal, 4 living flesh, 5 ice, 6 lava rock, 7 moss, 8 marble, 9 hive,
  //   10 data, 11 reef). `passages`: some of its rocks are winding passages (passages.js). `built`: made of rooms, not of caves.
  //   `wrecks`: how many of its structures are wrecks. `float`: scenery adrift. `veil`: creatures, not machines.
  //   `hides`: what one of its secret walls always leads to (burrows.js). `tunnel`: a secret room that is a single long way (throat.js). `late`: seconds until something comes to throw the ship out of a secret room, if it is not the usual.
  //   `sky`: which of the first four lends its events. `room`: a secret room, with what is in it: [what, columns, rows] from its centre (and who, if it sleeps there).
  //   How it looks (sky, colours, what is far away) is in src/draw/places.js.
  const STAGES = [
    { id: 'threshold', at: [0], name: 'Threshold Station', text: 'The locks are rigged with lasers. Pass when they go dark.', stuff: 0, built: true, sky: 0, float: ['debris'], rush: 'blade', beam: 'red', boss: ['bastion', 'kryx'], elites: ['walker', 'gunner', 'mid01', 'mid02'], guns: ['flak', 'laserturret', 'emp', 'barrel'], mix: { scout: [6, 0], redeye: [1.8, 1], fork: [1.6, 2], rampart: [.7, 4], blade: [1.2, 0], ironclad: [.32, 2], wasp: [1.1, 3], layer: [.36, 3], dart: [.72, 4], disk: [.9, 5], stalker: [.54, 6], barrier: [.45, 7] } },
    { id: 'belt', at: [1], name: 'Asteroid Belt', text: 'A rock canyon splits the belt in two.', stuff: 1, sky: 1, float: ['rockbig', 'rockmid', 'rockmid'], large: ['dishrock', 'drillrock', 'gemmine'], rush: 'dart', beam: 'gold', boss: ['quebranta', 'goliath'], elites: ['dread', 'walker', 'mid03', 'mid04'], guns: [['rail', 'artillery'], 'laserturret', 'emp', 'barrel'], mix: { scout: [4, 0], crusher: [2.6, 0], auger: [1.6, 0], quarry: [.8, 0], wasp: [1.1, 0], rock: [1.4, 0], dart: [1.1, 0], ironclad: [.54, 0], boulder: [.23, 0], disk: [.72, 0], mechabug: [.99, 4], sentry: [.45, 4], layer: [.27, 4], bomber: [.36, 5], skimmer: [.59, 5], strike: [.59, 7] } },
    { id: 'eater', at: [2], hides: 'throat', name: 'Inside the Star-Eater', text: 'The walls breathe. The acid rises in bursts.', stuff: 4, sky: 2, wrecks: .42, alive: true, heart: true, veil: true, float: ['cellgold', 'cellviolet', 'bone1', 'bone2', 'bone3', 'isle', 'isle2'], rush: 'parasite', beam: 'acid', boss: ['sistole', 'titan', 'titan', 'kraken'], elites: ['behemoth', 'brooder', 'mid05', 'mid06'], guns: ['cannon', 'bioturret', 'spike', 'sac'], mix: { swarmer: [6, 0], rasp: [3.4, 0], bonemaw: [2, 0], hatchery: [.8, 0], virus: [1.4, 0], parasite: [1.2, 0], finned: [1.1, 5], beetle: [.72, 0], mosquito: [.72, 5], carapace: [.32, 6], reaper: [.54, 6], spikeball: [.27, 0], weaver: [.45, 7], carrier: [.36, 8] } },
    { id: 'storm', at: [3], name: 'Veil Storm', text: 'The crystal discharges. Something huge moves inside.', stuff: 3, sky: 3, wall: 0, veil: true, float: ['gemrock', 'islemid', 'islebig', 'gemfloat'], large: ['ruinisle'], rush: 'parasite', beam: 'rose', boss: ['vespera', 'sentinel'], elites: ['frigate', 'cruiser', 'leviathan', 'golem', 'mid07', 'mid08'], guns: [['cannon', 'pillarlaser'], 'bioturret', 'crystalmine', 'sac'], mix: { swarmer: [5, 0], shardling: [3, 0], iris: [2, 0], geode: [1, 0], finned: [1.8, 0], brood: [1.4, 0], parasite: [1.1, 0], spinner2: [.9, 0], fang: [.45, 0], xiphos: [.63, 0], reaper: [.63, 0], krill: [.36, 0], weaver: [.45, 9], carrier: [.45, 9], plasma: [.72, 10] } },
    { id: 'graveyard', at: [1], name: 'Ship Graveyard', text: 'Hundreds of hulls, and something that builds with them.', stuff: 2, sky: 0, wrecks: .78, float: ['debris', 'debris', 'debris', 'rockmid', 'cube'], rush: 'blade', beam: 'gold', boss: ['almirante', 'colossus'], elites: ['walker', 'dread', 'gunner', 'mid23', 'mid24'], guns: [['flak', 'rail'], 'laserturret', 'emp', 'barrel'], mix: { blade: [4, 0], mauler: [3, 0], hook: [2, 0], mutiny: [.8, 0], scout: [1.4, 0], disk: [1.1, 0], mechabug: [1.1, 0], ironclad: [.54, 0], layer: [.41, 0], boulder: [.18, 0], barrier: [.5, 4], stalker: [.59, 4], bomber: [.45, 5], sentry: [.45, 5] } },
    { id: 'hollow', at: [2], name: 'Crystal Hollow', text: 'The crystal hears you. It answers with light.', stuff: 5, sky: 3, veil: true, float: ['islemid', 'gemfloat', 'gemfloat', 'islebig', 'gemrock'], rush: 'parasite', beam: 'rose', boss: ['boreal', 'quartz'], elites: ['golem', 'leviathan', 'mid09', 'mid10'], guns: [['pillarlaser', 'cannon'], 'bioturret', 'crystalmine', 'sac'], mix: { brood: [5, 0], shears: [3, 0], glider: [2.2, 0], iceberg: [.9, 0], spinner2: [1.2, 0], hunter: [.72, 0], fang: [.63, 0], mosquito: [.63, 5], xiphos: [.54, 5], krill: [.32, 6], beetle: [.54, 0], plasma: [.41, 8], parasite: [1.2, 0] } },
    { id: 'forge', at: [3], name: 'Precursor Forge', text: 'The machines never stopped. They have orders about you.', stuff: 6, built: true, sky: 1, wrecks: .12, float: ['debris', 'cube', 'debris'], rush: 'dart', beam: 'red', boss: ['caldera', 'engine'], elites: ['walker', 'dread', 'mid11', 'mid12'], guns: [['rail', 'artillery'], 'laserturret', 'emp', 'barrel'], mix: { blade: [4, 0], saw: [3, 0], kiln: [1.4, 0], smelter: [1, 0], disk: [1.5, 0], mechabug: [1.5, 0], wasp: [1.4, 0], stalker: [.63, 0], sentry: [.59, 0], skimmer: [.68, 0], strike: [.63, 0], barrier: [.54, 0], bomber: [.45, 9] } },
    // The secret region: the way in opens where the Devourer falls. After that, a portal of the depths may lead to it.
    { id: 'maw', needs: 'devourer', name: 'The Maw', text: 'It ate a whole world once. You are inside what is left.', stuff: 4, sky: 2, wrecks: .3, alive: true, veil: true, float: ['cellviolet', 'bone1', 'bone2', 'bone3', 'isle2'], rush: 'parasite', beam: 'acid', boss: 'heart', elites: ['behemoth', 'brooder', 'leviathan', 'mid05', 'mid06'], guns: ['cannon', 'bioturret', 'spike', 'sac'], mix: { swarmer: [5, 0], rasp: [3, 0], bonemaw: [2.4, 0], hatchery: [1, 0], parasite: [1.4, 0], finned: [1.4, 0], virus: [.9, 0], reaper: [.9, 0], xiphos: [.72, 0], mosquito: [.9, 0], carapace: [.36, 0], weaver: [.54, 0], carrier: [.54, 0], plasma: [.63, 0], spikeball: [.27, 0] } },
    { id: 'vault', name: 'Precursor Vault', text: 'It is on no chart. Its keepers are asleep.', stuff: 10, built: true, sky: 0, float: ['cube', 'debris'], beam: 'red', elites: ['walker', 'dread'], room: [['relic', 0, 0], ['chest', -4, 0], ['chest', 4, 0], ['guard', -16, -6], ['guard', 18, 6], ['sleeper', -17, 7, 'checksum'], ['sleeper', -12, 9, 'checksum'], ['sleeper', 14, -8, 'vector'], ['sleeper', 22, -5, 'vector'], ['sleeper', 28, 0, 'stack']] },
    { id: 'hour', name: 'The Frozen Hour', text: 'Everything here has already happened. Take what was left.', stuff: 8, sky: 3, veil: true, float: [], beam: 'rose', elites: ['golem'], room: [['jewel', 0, 0], ['core', -4, 0], ['core', 4, 0], ['guard', 19, 0], ['sleeper', -17, -7, 'horus'], ['sleeper', -17, 7, 'horus'], ['sleeper', 13, -9, 'umbra'], ['sleeper', 13, 9, 'umbra'], ['sleeper', 29, 0, 'ziggurat']] },
    { id: 'cradle', name: 'The Shed Skin', text: 'Something huge grew here, and left. It will be back.', stuff: 9, sky: 2, alive: true, veil: true, float: ['bone1', 'bone2', 'bone3'], beam: 'acid', elites: ['brooder', 'behemoth'], room: [['scale', 0, 0], ['chest', -4, 0], ['core', 4, 0], ['guard', -16, 6], ['guard', 18, -6]] },
    // Last in the list so that the numbers of the others, which saved games use, stay the same.
    { id: 'garden', at: [1], name: 'Orbital Garden', text: 'Nobody has pruned it in four hundred years. It has grown teeth.', stuff: 7, sky: 1, passages: true, float: [], rush: 'parasite', beam: 'acid', boss: ['dionea', 'goliath', 'colossus'], elites: ['behemoth', 'brooder', 'mid13', 'mid14'], guns: ['cannon', 'bioturret', 'spike', 'sac'], mix: { swarmer: [4, 0], briar: [4, 0], flytrap: [2.8, 0], orchard: [1, 0], beetle: [2, 0], finned: [2, 0], mosquito: [1.4, 3] } },
    { id: 'hive', at: [2], name: 'Amber Hive', text: 'Every cell holds a sleeper. You are making noise.', stuff: 9, sky: 2, passages: true, alive: true, veil: true, float: ['bone3'], rush: 'parasite', beam: 'gold', boss: ['vespa', 'titan', 'kraken'], elites: ['brooder', 'behemoth', 'mid17', 'mid18'], guns: ['cannon', 'bioturret', 'spike', 'sac'], mix: { swarmer: [5, 0], lancet: [3.2, 0], sickle: [2.2, 0], horn: [.9, 0], parasite: [1.4, 0], beetle: [1.1, 0], virus: [.9, 0], brood: [.9, 0], mosquito: [.9, 4], finned: [.72, 5], carapace: [.41, 5], hunter: [.54, 5], spikeball: [.23, 0], reaper: [.5, 6], carrier: [.41, 7], weaver: [.36, 8] } },
    { id: 'reef', at: [3], name: 'Abyssal Reef', text: 'A sea with no planet around it. Something keeps the lights on.', stuff: 11, sky: 3, passages: true, veil: true, float: ['glowcell'], rush: 'parasite', beam: 'rose', boss: ['fosa', 'kraken', 'sentinel'], elites: ['leviathan', 'behemoth', 'cruiser', 'mid21', 'mid22'], guns: [['cannon', 'pillarlaser'], 'bioturret', 'spike', 'sac'], mix: { finned: [5, 0], urchin: [2.4, 0], lure: [2.2, 0], helix: [1, 0], swarmer: [1.8, 0], krill: [.72, 0], parasite: [1.1, 0], spinner2: [.9, 0], brood: [.9, 0], xiphos: [.72, 0], reaper: [.63, 0], fang: [.45, 0], carapace: [.36, 0], weaver: [.5, 9], carrier: [.45, 9], plasma: [.68, 10] } },
    { id: 'temple', at: [2], name: 'Eclipse Temple', text: 'They worshipped a sun that is no longer there. It still answers.', stuff: 8, sky: 3, wall: 8, veil: true, float: [], rush: 'parasite', beam: 'gold', boss: ['meridiano', 'quartz', 'sentinel'], elites: ['golem', 'mid15', 'mid16'], guns: ['pillarlaser', 'laserturret', 'crystalmine', 'barrel'], mix: { brood: [5, 0], horus: [3.2, 0], umbra: [1.5, 0], ziggurat: [.7, 0], shardling: [1.8, 0], iris: [1.1, 0], geode: [.4, 5] } },
    { id: 'datavault', at: [3], name: 'Data Vault', text: 'Everything they knew is stored here. You are being indexed.', stuff: 10, built: true, sky: 0, float: ['cube', 'cube', 'debris'], rush: 'blade', beam: 'rose', boss: ['engine', 'sentinel'], elites: ['walker', 'dread', 'mid19', 'mid20'], guns: [['laserturret', 'rail'], 'laserturret', 'emp', 'barrel'], mix: { blade: [4, 0], checksum: [3.2, 0], vector: [1.4, 0], stack: [.8, 0], disk: [1.6, 0], mechabug: [1.4, 0], wasp: [1.2, 0], stalker: [.68, 0], barrier: [.6, 0], sentry: [.54, 0], skimmer: [.6, 0], strike: [.54, 0] } },
    // The stage of the old school (lane.js). `lane`: the screen moves on its own. Its map, its enemies and its boss are other than those of a region.
    { id: 'slipstream', lane: true, name: 'The Slipstream', text: 'The current carries you. Your arsenal sleeps: build another one with badges.', stuff: 1, sky: 1, beam: 'red', boss: 'harvester', mix: Object.fromEntries(['scout', 'dart', 'wasp', 'blade', 'redeye', 'disk', 'ironclad', 'barrier'].map(k => [k, [1, 0]])) },
    { id: 'throat', name: 'The Long Throat', text: 'It has been holding its breath.', stuff: 4, sky: 2, alive: true, veil: true, float: [], beam: 'acid', elites: [], tunnel: true, late: 150, room: [] },
  ];
  const STAGE = Object.fromEntries(STAGES.map((s, i) => [s.id, i]));

  // The climb. Every weapon, module and evolution is written with a few steps, and goes up in twice as many levels: the first level is
  // the first step and the last level the last one, so at the top it is worth the same as always and each level on the way gives half as much.
  //   What is counted (shots, jumps, flags) changes when its step is reached; what is measured (damage, reach, seconds) grows with every level.
  const LEVELS = 10;
  // The step where level n is, from 1 to `steps`, with its part of the way to the next one.
  const stepAt = (n, steps = 5, levels = LEVELS) => 1 + (n - 1) * (steps - 1) / (levels - 1);
  // The last whole step reached at level n: what used to be called its level, from 1 to 5. 0 if it is not on board.
  const fifth = n => n > 0 ? Math.floor(stepAt(n) + 1e-9) : 0;
  const trim = n => Math.abs(n) >= 20 ? Math.round(n) : +n.toPrecision(3);
  const COUNT = new Set(['shots', 'count', 'jumps', 'pierce', 'bounce', 'barrels', 'split', 'splits', 'frags', 'twice', 'hush', 'hops', 'limbs', 'back', 'most', 'link', 'beams', 'rays', 'bombs', 'chain', 'copies', 'guns', 'tails', 'kinds', 'again', 'stacks', 'born', 'walls', 'spots', 'seeds', 'spread']);
  // Two levels in a row may be worth the same when all they do is count: an offer never stops at one that brings nothing.
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const flag = v => typeof v !== 'number' || v === 0;
  function between(key, list, u) {
    const i = Math.min(list.length - 1, Math.floor(u + 1e-9) - 1), a = list[i], b = list[Math.min(list.length - 1, i + 1)], k = u - 1 - i; if (k < 1e-6 || a === b) return a; if (typeof b !== 'number' || typeof a !== 'number') return a;
    if (COUNT.has(key) && list.every(v => Number.isInteger(v)) || list.some(flag) && list.every(v => Number.isInteger(v) && v < 3)) return a; const v = a + (b - a) * k; return Number.isInteger(a) && Number.isInteger(b) && Math.max(a, b) >= 20 ? Math.round(v) : trim(v);
  }
  const row = (rows, key) => rows.map(r => r[key] ?? 0), keysOf = rows => [...new Set(rows.flatMap(r => Object.keys(r)))];
  const put = (o, k, v) => { if (v !== 0 || k in o) o[k] = v; return o; };
  const cap = s => s && s[0].toUpperCase() + s.slice(1);

  // ── Weapons ────────────────────────────────────────────────────────────────────────────────
  // Half of the damage follows its steps and half goes straight up, so that no level hits less than the one before.
  const HARD$1 = (list, n) => { const a = list[0], z = list.at(-1), u = stepAt(n); return trim((between('', list, u) + a + (z - a) * (n - 1) / (LEVELS - 1)) / 2); };
  const EVEN = new Set(['dmg', 'dps', 'cd', 'reach', 'radius', 'width', 'blast', 'size', 'life', 'dist', 'push', 'pull', 'speed', 'spin', 'need', 'shred', 'share', 'gain', 'burn', 'ice', 'count']);
  const NAMES = { cd: 'faster reload', reach: 'longer reach', radius: 'wider', width: 'wider', blast: 'bigger blast', size: 'bigger', life: 'lasts longer', dist: 'farther', push: 'stronger push', pull: 'stronger pull', speed: 'faster', burn: 'burns longer', need: 'freezes sooner', share: 'shares more damage', gain: 'stronger boost', dps: 'stronger poison', shred: 'less armor', ice: 'freezes for longer' };
  const MEASURED = /damage$|damage ×|damage for each|reload|^(much )?(wider|longer|bigger|farther|faster)|reach|area$|blast$|stronger|\blast|width|strength|length|sooner|thicker|holds longer|^for longer|freezes for|every \d+ s|for \d+ s$|\d s$|gain \d+%|shares \d+%|armor$|twice as fast/i;
  function climb(w) {
    const old = w.levels; if (old.length !== 5) return w; const keys = keysOf(old), levels = [], say = ['']; let last = 1;
    for (let n = 1; n <= LEVELS; n++) {
      const u = stepAt(n), r = {}; for (const k of keys) { const list = row(old, k), whole = COUNT.has(k) && list.every(Number.isInteger) && !(k === 'count' && list.at(-1) > 9); put(r, k, n === 1 || n === LEVELS ? list[n === 1 ? 0 : 4] : typeof list[4] !== 'number' ? list[Math.floor(u) - 1] : whole ? list[Math.floor(u + 1e-9) - 1] : k === 'count' ? Math.round((between('', list, u) + list[0] + (list[4] - list[0]) * (n - 1) / 9) / 2) : EVEN.has(k) && list.every(v => v > 0) ? HARD$1(list, n) : between(k, list, u)); }
      levels.push(r); if (n === 1) continue; const was = levels[n - 2], at = Math.floor(u + 1e-9), out = [], more = (r.dmg / was.dmg - 1) * 100;
      const many = old[4].count > 9; if (at > last) { out.push(...w.say[at - 1].split(', ').filter(t => !MEASURED.test(t) && !(many && /drones$/.test(t)))); last = at; }
      if (many && r.count > was.count) out.push(`+${r.count - was.count} drone${r.count - was.count > 1 ? 's' : ''}`); if (more > .5) out.push(`+${Math.round(more)}% damage`);
      // Of what is measured, only what is noticed; if nothing is, whatever changes the most.
      const grown = keys.filter(k => NAMES[k] && typeof r[k] === 'number' && r[k] !== was[k]).map(k => [NAMES[k], Math.abs(r[k] / (was[k] || r[k]) - 1)]).sort((a, b) => b[1] - a[1]); for (const [name, by] of grown) if (out.length < 3 && (by > .045 || !out.length) && !out.includes(name)) out.push(name); say.push(cap(out.slice(0, 3).join(', ')));
    }
    return { ...w, levels, say };
  }

  // ── What is said of a module or an evolution ───────────────────────────────────────────────
  // The words of the last step reached, with the numbers of the level: each number of the text is looked up among the values it was written from.
  const round$1 = v => +v.toFixed(Math.abs(v) < 1 ? 2 : Math.abs(v) < 10 ? 1 : 0);
  function retell(text, from, now) {
    return text.replace(/\d+(?:\.\d+)?/g, d => { const n = Number(d), fits = Object.keys(from).filter(k => typeof from[k] === 'number' && [1, 100].some(m => Math.abs(Math.abs(from[k]) * m - n) < 1e-6)), hit = fits.some(k => from[k] === now[k]) ? null : fits[0]; if (hit) return round$1(Math.abs(now[hit]) * (Math.abs(Math.abs(from[hit]) - n) < 1e-6 ? 1 : 100)); return d; });
  }
  // A module of the way: `at` and `say` with five values become ten; those already written with ten stay as they are.
  function climbGear(m) {
    const old = m.at.slice(1); if (old.length !== 5) return m; const at = Array.from({ length: LEVELS }, (_, i) => between('', old, stepAt(i + 1)));
    return { ...m, at: [0, ...at], say: at.map((v, i) => { const s = Math.floor(stepAt(i + 1) + 1e-9) - 1; return retell(m.say[s], { v: old[s] }, { v }); }) };
  }
  // The ranks of an evolution, spread over `top` levels.
  function climbRanks(f, top, words) {
    const old = f.ranks, keys = keysOf(old), ranks = [], say = []; for (let n = 1; n <= top; n++) {
      const u = stepAt(n, old.length, top), s = Math.floor(u + 1e-9) - 1, r = {}; for (const k of keys) put(r, k, between(k, row(old, k), u)); ranks.push(r); const said = retell(f.say[s], old[s], r); say.push(n > 1 && (say.includes(said) || s >= 5 && !f.whole) ? words(ranks[n - 2], r) : said);
    } return { ...f, ranks, say };
  }

  // The ways to play: how hard a run is, and the Classic mode.
  // Hard and Extreme open for each region once it has been beaten one step below. `foes`: how much harder the enemies hit. `hold`: how much more they hold. `threat`: how much faster the threat rises. `walls`: whether touching a wall hurts.
  const DARES = [
    { id: 'normal', name: 'Normal', text: 'Walls only push you back.', foes: 1, hold: .85, threat: 1, walls: false },
    { id: 'hard', name: 'Hard', text: 'Walls hurt. Enemies hit 50% harder and hold 75% more. The threat rises 50% faster.', foes: 1.5, hold: 1.5, threat: 1.5, walls: true },
    { id: 'extreme', name: 'Extreme', text: 'Walls hurt. Enemies hit twice as hard and hold more than twice as much. The threat rises twice as fast.', foes: 2, hold: 2, threat: 2, walls: true },
  ];
  // The Classic mode: the sixteen side-scrolling stages in a row, one hit for each ship, and points.
  const CLASSIC = {
    // The way, by the `id` of THEMES. What asks for more hands goes last.
    order: ['01', '02', 'choir', '13', '07', '03', 'trench', '08', '04', '09', '06', '05', 'craw', '12', '10', '11'], ships: 3, most: 9,
    // What the ship picks up is kept to the end, so its enemies go on from where those of the stage before were. For each stage, how much they hold where it starts; the next number is where it ends. `hard`: the same for its bosses.
    tough: [1.4, 3.4, 5.4, 7, 8.3, 9.4, 10.4, 11.3, 12.2, 13, 13.8, 14.6, 15.4, 16.2, 17, 17.8, 18.6], hard: [1, 1.7, 2.4, 3, 3.5, 3.9, 4.3, 4.6, 4.9, 5.2, 5.5, 5.8, 6.1, 6.4, 6.7, 7], shots: .035, // and what their shots gain in speed with each stage
    coil: .18, // how much sooner the charged shot is full with each capacitor
    // What the badges bring, by turns. A `life` is one more ship here. As nothing is lost on the way, from the second stage on only one of each `spare` is a badge, and the others leave ingots.
    bag: ['gun', 'missile', 'gun', 'option', 'shield', 'gun', 'missile', 'speed', 'gun', 'barrier', 'missile', 'gun', 'life', 'gun', 'missile', 'option', 'gun', 'coil', 'missile', 'gun', 'shield', 'missile'], spare: 2,
    // Points. `foe`: for each point of life of what falls, as its table says (FLIERS). `squad`: a whole one; each one also raises the multiplier, up to `chain`, and losing a ship puts it back to one.
    // `badge`: each one, and `spare` when it has nothing left to give. `boss`: and `deeper`, more for each stage. `clear`: at the end of a stage, for each ship left; `whole`: with none lost in it.
    points: { foe: 6, least: 50, squad: 1000, chain: 8, badge: 500, spare: 5000, credit: 250, boss: 50000, deeper: 10000, clear: 5000, whole: 30000 },
    places: 10, // of the ranking
  };

  // The weapons that open with the way (tiers 2 to 4). What each one does is in rules/arsenal.js; how it looks, in draw/arsenal-show.js.
  // Each column has the values of the five levels, or a single one for all of them. `code`: its name in docs/evoluciones.
  // A tier opens for good the first time a run enters the region `opens` without dying. The way counts without its secret rooms.
  const OPENS = [0, 1, 4, 7, 11];
  const tierOf = regions => OPENS.filter(n => regions >= n).length - 1;
  const table = cols => [0, 1, 2, 3, 4].map(i => Object.fromEntries(Object.entries(cols).map(([k, v]) => [k, Array.isArray(v) ? v[i] : v])));
  const w = (code, tier, name, text, cols, say, evo) => ({ code, tier, name, text, levels: table(cols), say: ['', ...say.split('|')], ...(evo && { needs: evo[0], evolution: { ...table(cols)[4], name: evo[1], text: evo[2], ...evo[3] } }) });
  const ARSENAL = {
    // Tier 2: ten weapons.
    bouncer: w('BL', 2, 'Bouncing Laser', 'Fires lasers at 60° angles that bounce off every surface.', { shots: [1, 2, 2, 3, 3], dmg: [24, 29, 29, 38, 40], bounce: [2, 2, 3, 3, 4], pierce: [1, 1, 3, 3, 99], cd: 1.05 }, '+1 laser, +20% damage|3 bounces, pierces 3 enemies|+1 laser, +30% damage|4 bounces, pierces everything'),
    saw: w('W23', 2, 'Rotary Saw', 'A saw on the bow. It grinds whatever you meet head on.', { dmg: [16, 21, 22, 24, 28], reach: [17, 17, 25, 25, 27], slow: [0, 0, 0, 1, 1], rear: [0, 0, 0, 0, 1], cd: .13 }, '+30% damage|Longer|Slows what it grinds|Another saw on the stern'),
    halo: w('W38', 2, 'Halo Drones', 'Drones shaped like a ring. Shots that cross them come out stronger.', { count: [1, 1, 2, 2, 3], gain: [.2, .35, .35, .35, .5], split: [0, 0, 0, 1, 1], dmg: [12, 16, 17, 21, 26], cd: .3 }, 'Shots gain 35% damage|+1 drone|Shots split in two when crossing|+1 drone, shots gain 50% damage'),
    plasma: w('W1', 2, 'Plasma Thrower', 'A short cone of fire. What it touches keeps burning.', { reach: [78, 90, 96, 108, 122], dmg: [6, 7.5, 9, 11, 13], burn: [2, 2, 3, 3, 4], cd: .15 }, 'Longer cone, more damage|+20% damage, burns for 3 s|Longer cone, +20% damage|Longer cone, burns for 4 s', ['area', 'Solar Breath', 'Also fires backwards and leaves flames in the air.', { rear: true, trail: true, dmg: 18, reach: 135 }]),
    mines: w('W3', 2, 'Proximity Mines', 'Leaves mines behind the ship.', { shots: [1, 1, 2, 2, 3], dmg: [34, 44, 44, 54, 64], blast: [36, 40, 40, 46, 50], cd: [1.5, 1.4, 1.4, 1.3, 1.2] }, '+10 damage, bigger blast|+1 mine|+10 damage, bigger blast|+1 mine, +10 damage', ['luck', 'Minefield', 'Each mine that blows up sows three more.', { seeds: 3, dmg: 72 }]),
    flakgun: w('W5', 2, 'Flak Cannon', 'A shell that bursts half way into fragments.', { frags: [8, 10, 12, 14, 18], dmg: [16, 18, 22, 26, 30], cd: [1.3, 1.25, 1.2, 1.1, .95] }, '+2 fragments|+2 fragments, +4 damage|+2 fragments, +4 damage|+4 fragments, faster reload', ['haste', 'Flak Curtain', 'Each fragment bursts again.', { again: true }]),
    venom: w('W25', 2, 'Venom Darts', 'Fast darts that poison. The more of them, the more it hurts.', { shots: [3, 5, 5, 5, 5], dmg: [8, 8, 9, 9, 10], dps: [5, 5, 5, 6.5, 8], life: [3, 3, 5, 5, 5], spread: [0, 0, 0, 0, 1], cd: .8 }, '+2 darts|Poison lasts 5 s|+30% poison damage|Poison spreads when they die'),
    quillburst: w('W31', 2, 'Quill Burst', 'Every few seconds, quills fly out in all directions.', { shots: [8, 12, 12, 16, 16], dmg: [22, 22, 28, 28, 32], pierce: [0, 0, 0, 0, 3], cd: 1.7 }, '+4 quills|+25% damage|+4 quills|Quills pierce'),
    shuriken: w('W33', 2, 'Ice Shuriken', 'A star of ice that slows and breaks into splinters.', { shots: [1, 1, 2, 2, 2], frags: [3, 3, 3, 5, 5], dmg: [34, 43, 43, 45, 48], ice: [0, 0, 0, 0, 1], cd: 1 }, '+25% damage|+1 star|+2 splinters|Freezes instead of slowing'),
    ricochet: w('W13', 2, 'Ricochet Rounds', 'Bullets that bounce off walls and enemies.', { shots: [1, 2, 2, 3, 3], dmg: [13, 13, 16, 16, 20], bounce: [2, 3, 3, 4, 6], cd: .5 }, '+1 bullet, 3 bounces|+3 damage|+1 bullet, 4 bounces|+4 damage, 6 bounces', ['luck', 'Chaos Rounds', 'They gain 20% damage with each bounce.', { gain: .2, bounce: 9 }]),
    // Tier 3: fifteen weapons.
    rail: w('W2', 3, 'Rail Driver', 'A slow, huge shot. It pierces everything, even walls that break.', { dmg: [115, 150, 190, 240, 310], width: [7, 8, 10, 11, 14], cd: [2.8, 2.7, 2.5, 2.3, 2] }, '+35 damage|+40 damage, wider|+50 damage, faster reload|+70 damage, wider, faster reload', ['crit', 'Planet Cracker', 'Every critical hit repeats the shot.', { again: 3, dmg: 340 }]),
    disc: w('W4', 3, 'Rift Disc', 'A disc that goes out, comes back and hits twice.', { shots: [1, 1, 2, 2, 3], dmg: [30, 42, 42, 54, 66], dist: [160, 175, 185, 210, 230], cd: 1.7 }, '+12 damage, farther|+1 disc|+12 damage, farther|+1 disc, +12 damage', ['speed', 'Rift Saws', 'The discs do not come back: they bounce all over the screen.', { loose: 5, dmg: 58 }]),
    ember: w('W35', 3, 'Ember Ring', 'A ring of fire grows from the ship and lights up all it touches.', { reach: [95, 120, 120, 125, 130], dmg: [20, 22, 24, 26, 30], burn: [2, 2, 4, 4, 4], twice: [0, 0, 0, 0, 1], cd: [3, 3, 3, 2, 2] }, '+25% reach|Fire lasts twice as long|Faster reload|Two rings in a row'),
    grenade: w('W26', 3, 'Ion Grenades', 'Grenades that hop from enemy to enemy and keep them from firing.', { shots: [1, 1, 1, 2, 2], dmg: [26, 29, 33, 35, 39], blast: [36, 45, 45, 47, 50], hush: [1, 1, 2, 2, 2], hops: [1, 1, 1, 2, 3], cd: 1.5 }, '+25% area|Silences for 2 s|+1 grenade|Hops three times'),
    sonic: w('W14', 3, 'Sonic Pulse', 'A wave that pushes enemies away and wipes out bullets.', { reach: [95, 105, 120, 130, 150], dmg: [18, 22, 26, 32, 40], push: [26, 30, 38, 44, 54], cd: [3.8, 3.5, 3.2, 2.9, 2.5] }, 'Wider, faster reload|Wider, stronger push|Wider, faster reload|Much wider, faster reload', ['area', 'Resonance', 'Two waves in a row. The second one stuns.', { twice: true }]),
    spit: w('W9', 3, 'Corrosive Spit', 'Spits acid that stays afloat in pools.', { shots: [1, 2, 2, 3, 3], dmg: [13, 13, 17, 17, 22], life: [3, 3, 4, 4, 5], blast: [30, 32, 34, 36, 40], cd: 1.4 }, '+1 pool|+4 damage, lasts 4 s|+1 pool|+5 damage, lasts 5 s', ['hull', 'Living Acid', 'Every kill inside a pool makes it grow.', { grow: true }]),
    harpoon: w('W10', 3, 'Grav Harpoon', 'Hooks the largest enemy and drags it against the others.', { shots: 1, dmg: [36, 46, 58, 72, 90], life: [2.4, 2.8, 3.2, 3.6, 4.2], reach: [230, 250, 270, 290, 320], cd: [4, 3.8, 3.6, 3.4, 3] }, '+10 damage, holds longer|+12 damage, longer reach|+14 damage, holds longer|+18 damage, faster reload', ['armour', 'Wrecking Ball', 'Hooks three and swings them around you.', { shots: 3, swing: true }]),
    splitter: w('W15', 3, 'Splitter Beam', 'A beam that divides into three when it touches the first enemy.', { shots: 1, limbs: [3, 3, 4, 4, 5], dmg: [34, 44, 50, 62, 78], reach: [150, 165, 180, 200, 230], cd: [1.2, 1.15, 1.1, 1, .9] }, '+10 damage|+1 branch|+12 damage, longer|+1 branch, +16 damage', ['damage', 'Shattered Light', 'Each branch divides again, up to nine.', { again: true }]),
    torpedo: w('W21', 3, 'Heavy Torpedo', 'Slow and heavy. It bursts with the first thing it touches and takes half the screen with it.', { shots: [1, 1, 1, 1, 2], dmg: [130, 170, 175, 185, 200], blast: [92, 92, 115, 115, 120], cd: [4, 4, 4, 3, 3] }, '+30% damage|+25% blast|Reloads in 3 s|Launches two torpedoes'),
    crescent: w('W22', 3, 'Crescent Blades', 'Two half moons of energy fly out up and down, and cross in front of the ship.', { shots: [2, 2, 2, 2, 4], dmg: [44, 55, 58, 62, 68], size: [11, 11, 15, 15, 16], back: [0, 0, 0, 1, 1], cd: 1.5 }, '+25% damage|Bigger|They cross again on the way back|Four half moons'),
    javelin: w('W24', 3, 'Javelin Rain', 'A handful of javelins goes up, turns and dives onto enemies.', { shots: [4, 6, 6, 9, 9], dmg: [36, 36, 45, 45, 50], blast: [0, 0, 0, 0, 30], cd: 1.7 }, '+2 javelins|+25% damage|+3 javelins|They stick and burst'),
    net: w('W27', 3, 'Capture Net', 'Traps a group. The damage one of them takes reaches all of them.', { most: [3, 5, 5, 5, 9], share: [.3, .3, .5, .5, .8], life: [2.5, 2.5, 2.5, 4.5, 4.5], dmg: [24, 28, 34, 40, 50], cd: 4.4 }, 'Traps 5|Shares 50% of the damage|Lasts 2 s longer|Traps 9 and shares 80%'),
    bonelance: w('W28', 3, 'Bone Lance', 'A lance that pierces and stays stuck in the air. Whoever touches it is hurt.', { shots: [1, 1, 1, 2, 2], dmg: [48, 60, 60, 62, 68], life: [2, 2, 4, 4, 4], frags: [0, 0, 0, 0, 7], cd: 1.6 }, '+25% damage|Stays for 4 s|+1 lance|Breaks into splinters'),
    jelly: w('W30', 3, 'Volt Jellyfish', 'Jellyfish drift slowly and shock whatever comes near.', { count: [1, 2, 2, 3, 3], dmg: [24, 24, 26, 28, 32], reach: [82, 82, 102, 105, 110], life: [6, 6, 6, 9, 9], link: [0, 0, 0, 0, 1], cd: 6 }, '+1 jellyfish|+25% reach|+1 jellyfish, 9 s|Shocks jump between jellyfish'),
    mortar: w('W40', 3, 'Triple Mortar', 'Three shells that fly over walls and look for hidden enemies.', { shots: [3, 3, 3, 5, 5], dmg: [44, 55, 58, 60, 66], blast: [30, 30, 38, 38, 40], fire: [0, 0, 0, 0, 1], cd: 1.9 }, '+25% damage|+25% blast|+2 shells|They leave fire where they land'),
    // Tier 4: sixteen weapons.
    gravbomb: w('W6', 4, 'Gravity Bomb', 'Gathers enemies in one point and implodes.', { dmg: [90, 120, 150, 190, 240], blast: [58, 64, 70, 76, 86], pull: [150, 170, 190, 210, 240], cd: [3.4, 3.2, 3, 2.8, 2.5] }, '+30 damage, stronger pull|+30 damage, wider|+40 damage, wider|+50 damage, wider, faster reload', ['magnet', 'Black Well', 'It implodes twice and pulls in crystals.', { twice: true }]),
    nanites: w('W7', 4, 'Nanite Swarm', 'A cloud of drones that clings to an enemy, and to the next one when it dies.', { count: [6, 9, 12, 16, 22], dmg: 4.2, speed: [190, 210, 230, 260, 300], cd: .2 }, '+3 drones|+3 drones, faster|+4 drones, faster|+6 drones, faster', ['learn', 'Grey Tide', 'The cloud multiplies with every kill.', { tide: 46 }]),
    cryoray: w('W8', 4, 'Cryo Ray', 'A ray that slows until it freezes. Frozen enemies take double damage.', { dmg: [7, 9, 11, 13, 16], reach: [170, 190, 210, 230, 260], need: [1, .85, .7, .55, .4], ice: [1.5, 1.8, 2.1, 2.5, 3], beams: [1, 1, 2, 2, 3], cd: .12 }, 'Freezes sooner, longer reach|+1 ray|Freezes sooner, for longer|+1 ray, freezes for 3 s', ['shield', 'Absolute Zero', 'Frozen enemies burst into splinters.', { shatter: 8 }]),
    orbital: w('W11', 4, 'Orbital Strike', 'A column of light falls on the thickest crowd.', { shots: [1, 1, 2, 2, 3], dmg: [95, 125, 125, 160, 200], width: [18, 20, 22, 25, 30], cd: [3, 2.8, 2.7, 2.6, 2.3] }, '+30 damage|+1 column|+35 damage, wider|+1 column, +40 damage', ['hope', 'Judgment', 'The column crosses the screen from side to side.', { sweep: true }]),
    blades: w('W12', 4, 'Phase Blades', 'Quick slashes around the ship when something comes near.', { shots: [2, 3, 4, 5, 6], dmg: [28, 32, 38, 44, 54], reach: [66, 72, 80, 88, 98], cd: .5 }, '+1 slash|+1 slash, +6 damage|+1 slash, longer reach|+1 slash, +10 damage', ['crit', 'Thousand Cuts', 'The slashes appear on any enemy in sight.', { any: true, shots: 9 }]),
    singcannon: w('W16', 4, 'Singularity Cannon', 'A black hole that moves slowly and swallows what it finds.', { shots: 1, blast: [30, 34, 38, 43, 50], dmg: [14, 17, 21, 26, 33], life: [3, 3.3, 3.6, 4, 4.6], cd: [4.6, 4.4, 4.2, 4, 3.6] }, 'Bigger, +3 damage|Bigger, +4 damage|Bigger, lasts longer|Much bigger, +7 damage', ['magnet', 'Twin Singularity', 'Two holes that turn around each other.', { twin: true }]),
    pylon: w('W17', 4, 'Precursor Pylon', 'Plants an obelisk that fires in all directions.', { rays: [4, 5, 6, 7, 8], dmg: [20, 24, 29, 35, 44], life: [6, 7, 8, 9, 10], cd: [6, 6, 5.6, 5.2, 4.8] }, '+1 ray, +4 damage|+1 ray, lasts 8 s|+1 ray, +6 damage|+1 ray, lasts 10 s', ['learn', 'Pylon Network', 'Three obelisks joined by beams.', { net: true }]),
    tear: w('W18', 4, 'Veil Tear', 'Opens a rift from side to side. Whoever crosses it is hurt.', { count: 1, dmg: [22, 28, 34, 42, 54], width: [9, 10, 12, 14, 17], life: [2.4, 2.8, 3.2, 3.6, 4.2], cd: [4.6, 4.4, 4.2, 4, 3.8] }, '+6 damage, lasts longer|+6 damage, thicker|+8 damage, thicker|+12 damage, lasts 4.2 s', ['speed', 'Broken Sky', 'Three rifts at once.', { count: 3 }]),
    timelance: w('W19', 4, 'Time Lance', 'Stops a strip of the screen. The damage they take there arrives all at once.', { life: [1.6, 1.8, 2, 2.3, 2.6], width: [60, 70, 82, 94, 110], gain: [1.5, 1.65, 1.8, 2, 2.3], dmg: [30, 36, 44, 54, 68], cd: [6, 5.8, 5.6, 5.3, 5] }, 'Wider, damage ×1.65|Wider, damage ×1.8|Wider, damage ×2|Wider, damage ×2.3', ['haste', 'Stolen Hour', 'Stops the whole screen.', { whole: true }]),
    dyingstar: w('W20', 4, 'Dying Star', 'A wave of light fills the screen. The less hull you have, the more it hurts.', { dmg: [50, 64, 80, 100, 130], cd: [5, 4.8, 4.5, 4.2, 3.8] }, '+14 damage|+16 damage, faster reload|+20 damage, faster reload|+30 damage, faster reload', ['hull', 'Last Star', 'It also repairs some hull for each kill.', { heal: .5 }]),
    mawcannon: w('W29', 4, 'Maw Cannon', 'A mouth that swallows enemy bullets and spits them back as one huge shot.', { most: [5, 8, 8, 8, 15], dmg: [26, 26, 34, 36, 40], reach: [26, 26, 26, 36, 38], pierce: [1, 1, 1, 1, 99], cd: 2 }, 'Holds 8 bullets|+30% damage for each bullet|Wider mouth|Holds 15 bullets and pierces'),
    chain: w('W32', 4, 'Crimson Chain', 'A chain of energy lashes in a half circle in front of the ship.', { reach: [100, 120, 120, 122, 126], dmg: [58, 60, 78, 80, 86], back: [0, 0, 0, 1, 1], full: [0, 0, 0, 0, 1], cd: 1.8 }, '+20% length|+30% damage|The lash goes and comes back|It goes all the way round'),
    acidwave: w('W34', 4, 'Acid Wave', 'A wave that moves on and widens. Whoever it crosses loses armor.', { dmg: [40, 44, 48, 52, 60], shred: [.1, .1, .2, .2, .2], size: [1, 1.25, 1.25, 1.25, 1.3], rear: [0, 0, 0, 1, 1], pools: [0, 0, 0, 0, 1], cd: 2.6 }, '+25% width|−20% armor|Also leaves backwards|Leaves pools behind'),
    vortex: w('W36', 4, 'Tidal Vortex', 'A whirl you leave behind. It traps and grinds whoever chases you.', { shots: [1, 1, 1, 2, 2], pull: [120, 156, 160, 165, 175], dmg: [11, 13, 14, 15, 18], life: [3, 3, 5, 5, 5], burst: [0, 0, 0, 0, 90], cd: 3.2 }, '+30% strength|Lasts 5 s|Two whirls|Bursts when it closes'),
    suns: w('W37', 4, 'Binary Suns', 'Two suns circle far from the ship and burn everything between them.', { dmg: [16, 20, 21, 23, 28], reach: [66, 66, 88, 90, 94], size: [15, 15, 16, 17, 23], ray: [0, 0, 0, 1, 1], spin: [1.7, 1.7, 1.7, 1.8, 3.4], cd: .18 }, '+25% damage|Farther apart|A beam joins them|Bigger, and twice as fast'),
    bomber: w('W39', 4, 'Stealth Bomber', 'An invisible bomber crosses the screen and leaves a row of bombs.', { bombs: [5, 7, 7, 7, 8], dmg: [80, 80, 88, 94, 105], blast: [38, 38, 50, 50, 54], shots: [1, 1, 1, 1, 2], cd: [8, 8, 8, 6, 6] }, '+2 bombs|+30% blast|Every 6 s|Two bombers'),
  };

  // Weapons and rarity. Every number to tune is in this folder.
  // Distances are in world units: a tile is 16 and the default view is 960 × 540.
  const MAX_LEVEL = LEVELS, WEAPON_SLOTS = 4;

  // Rarity of each offer. `gain`: levels it gives. `odds`: weight in the first region. Whoever takes a rare one draws again for that same thing alone, one rarity
  // lower: `again` is its chance, and if it fails the draw is a common one, which ends it. A diamond with all the luck gives five levels: 2 + 1 + 1 + 1.
  const TIERS = [
    { id: 'blue', name: 'Common', gain: 1, again: 0, odds: 70 }, { id: 'purple', name: 'Rare', gain: 1, again: 1, odds: 23.5 }, { id: 'gold', name: 'Epic', gain: 1, again: .5, odds: 6 }, { id: 'diamond', name: 'Diamond', gain: 2, again: .5, odds: .5 },
  ];
  // The rarest reward: any level or chest can turn into a diamond chest. More offers, and the high rarities `boost` times as likely.
  const RICH = { chance: .005, offers: 5, boost: 2 };
  const POWER = .057; // Extra damage for each level gained above the maximum.
  // An evolved weapon, from its first level to the last: each one multiplies its damage by this, on top of POWER. With both, the last one hits about five times as hard as the first.
  const EVO_RISE = 1.0462;

  // Each weapon is written in five steps, `levels[i]` its values and `say[i]` what each one brings; data/climb.js spreads them over its ten levels.
  // A weapon at the top level becomes its `evolution` if the ship carries the module `needs`.
  const STEPS = {
    cannon: { name: 'Pulse Cannon', text: 'Fires straight ahead.', needs: 'haste',
      levels: [{ shots: 1, dmg: 12, cd: .26 }, { shots: 2, dmg: 11, cd: .26 }, { shots: 2, dmg: 15, cd: .25 }, { shots: 3, dmg: 15, cd: .25 }, { shots: 3, dmg: 19, cd: .23, pierce: 1 }],
      say: ['', '+1 shot', '+4 damage', '+1 shot', '+4 damage, pierces one enemy'],
      evolution: { name: 'Skarrh Barrage', text: 'A fan of five piercing shots.', shots: 5, dmg: 22, cd: .22, pierce: 3, fan: .34 } },
    laser: { name: 'Laser', text: 'A beam that pierces everything in line.', needs: 'damage',
      levels: [{ dmg: 26, cd: 2.4, width: 6 }, { dmg: 38, cd: 2.3, width: 7 }, { dmg: 42, cd: 1.8, width: 8 }, { dmg: 54, cd: 1.8, width: 13 }, { dmg: 60, cd: 1.6, width: 13, rear: true }],
      say: ['', '+12 damage', 'Faster reload', 'Wider beam, +12 damage', 'Also fires backwards'],
      evolution: { name: 'Particle Lance', text: 'A constant beam that never shuts off.', dmg: 17, cd: .12, width: 15, steady: true } },
    missile: { name: 'Missiles', text: 'They seek targets and explode.', needs: 'crit',
      levels: [{ shots: 1, dmg: 20, cd: 1.5, blast: 18 }, { shots: 2, dmg: 20, cd: 1.5, blast: 18 }, { shots: 2, dmg: 30, cd: 1.4, blast: 20 }, { shots: 3, dmg: 32, cd: 1.4, blast: 22 }, { shots: 4, dmg: 38, cd: 1.3, blast: 28 }],
      say: ['', '+1 missile', '+10 damage', '+1 missile', '+1 missile, bigger blast'],
      evolution: { name: 'Nova Swarm', text: 'Eight missiles per salvo.', shots: 8, dmg: 38, cd: 1.05, blast: 28 } },
    option: { name: 'Wingmen', text: 'Small ships that follow you and fire.', needs: 'speed',
      levels: [{ count: 1, dmg: 8, cd: .5 }, { count: 2, dmg: 8, cd: .5 }, { count: 2, dmg: 12, cd: .45 }, { count: 3, dmg: 13, cd: .42 }, { count: 4, dmg: 15, cd: .4 }],
      say: ['', '+1 wingman', '+4 damage', '+1 wingman', '+1 wingman, +2 damage'],
      evolution: { name: 'Red Squadron', text: 'Four wingmen that aim on their own and pierce.', count: 4, dmg: 24, cd: .34, pierce: 2, aim: true } },
    // Asked by the author (0.75.0): with each level it hurts more, covers a fifth more of what it covered at first, beats more often and takes more off every shot that hits the ship, up to 70 % (`guard`, in `hurt`).
    // With the armour it becomes the Aegis of the Veil (data/evolutions.js), that puts shots out at its edge.
    field: { name: 'Veil Field', text: 'Hurts whatever comes close and weakens the shots that hit you.', needs: 'area',
      levels: Array.from({ length: 10 }, (_, i) => ({ radius: Math.round(34 * (1 + .2 * i)), dmg: +(6 + 1.6 * i).toFixed(1), cd: +(.4 / (1 + .1 * i)).toFixed(3), guard: +(.07 * (i + 1)).toFixed(2) })),
      say: Array.from({ length: 10 }, (_, i) => i ? `+20% area, more damage, faster. Shots hurt ${7 * (i + 1)}% less` : ''),
      evolution: { name: 'Veil Tempest', text: 'A huge field that also slows. Shots hurt 70% less.', radius: 120, dmg: 30, cd: .18, slow: .5, guard: .7 } },
    pearl: { name: 'Pearl', text: 'Circles you, deals damage and stops bullets.', needs: 'shield',
      levels: [{ count: 1, dmg: 14, radius: 36, spin: 3 }, { count: 2, dmg: 14, radius: 36, spin: 3 }, { count: 2, dmg: 22, radius: 40, spin: 3.3 }, { count: 3, dmg: 24, radius: 42, spin: 3.4 }, { count: 4, dmg: 30, radius: 46, spin: 3.6 }],
      say: ['', '+1 pearl', '+8 damage', '+1 pearl', '+1 pearl, +6 damage'],
      evolution: { name: 'Pearl Crown', text: 'Two rings of pearls turning opposite ways.', count: 7, dmg: 40, radius: 44, spin: 3.8, double: true } },
    arc: { name: 'Ion Arc', text: 'Lightning that jumps between enemies.', needs: 'armour',
      levels: [{ jumps: 3, dmg: 16, cd: 1.4, reach: 110 }, { jumps: 4, dmg: 18, cd: 1.4, reach: 115 }, { jumps: 4, dmg: 28, cd: 1.3, reach: 120 }, { jumps: 6, dmg: 30, cd: 1.3, reach: 125 }, { jumps: 7, dmg: 36, cd: 1.05, reach: 130 }],
      say: ['', '+1 jump', '+10 damage', '+2 jumps', 'Faster reload, +1 jump'],
      evolution: { name: 'Veil Lightning', text: 'Jumps across fourteen enemies.', jumps: 14, dmg: 46, cd: .75, reach: 170 } },
    turret: { name: 'Turret Fire', text: 'A turret runs round the hull and fires very fast where you are heading.', needs: 'learn',
      levels: [{ barrels: 1, dmg: 5, cd: .1 }, { barrels: 1, dmg: 7, cd: .1 }, { barrels: 1, dmg: 7.5, cd: .08 }, { barrels: 2, dmg: 7.5, cd: .08 }, { barrels: 2, dmg: 10, cd: .072 }],
      say: ['', '+2 damage', 'Faster fire', 'Second barrel', '+2.5 damage, faster fire'],
      evolution: { name: 'Hunter Protocol', text: 'A second turret aims at the most dangerous enemy.', barrels: 2, dmg: 12, cd: .068, second: true } },
    ...ARSENAL,
  };
  const WEAPONS = Object.fromEntries(Object.entries(STEPS).map(([id, w]) => [id, climb(w)]));

  // The modules that open with the way: five with tier 2, ten with tier 3 and five with tier 4. `at`: their value in five steps, that data/climb.js spreads over the ten levels, or in ten if each one is different; `dmg`: damage that comes with them. What they do is in rules/gear.js.
  const m = (code, tier, name, text, at, say, more) => climbGear({ code, tier, name, text, at: [0, ...at], say: say.split('|'), ...more });
  const EB = [.04, .05, .06, .06, .07, .08, .09, .1, .11, .12], PR = [0, .01, .03, .04, .06, .07, .08, .1, .11, .12], pc = v => Math.round(v * 100), LURE = [20, 19.5, 19, 18.5, 18, 17, 16, 15, 14.5, 14], EYE = [1.25, 1.35, 1.4, 1.45, 1.5, 1.6, 1.7, 1.8, 1.9, 2], AT = [0, 0, 0, 1, 1, 1, 1, 1, 1, 2], IN = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4];
  const GEAR = {
    longburn: m('M1', 2, 'Long Burn', 'What stays in place lasts longer: fire, mines, fields, poison.', [.12, .24, .36, .48, .65], '+12% duration|+24% duration|+36% duration|+48% duration|+65% duration'),
    extrabarrel: m('M2', 2, 'Extra Barrel', 'More projectiles for the weapons that throw them.', AT, AT.map((n, i) => `${n ? `+${n} projectile${n > 1 ? 's' : ''}, ` : ''}+${pc(EB[i])}% damage`).join('|'), { dmg: [0, ...EB] }),
    piercing: m('M3', 2, 'Piercing Rounds', 'Shots pierce more enemies.', IN, IN.map((n, i) => `Pierces ${n} more${PR[i] ? `, +${pc(PR[i])}% damage` : ''}`).join('|'), { dmg: [0, ...PR] }),
    quills: m('M7', 2, 'Quill Plating', 'Whoever touches you is hurt and thrown back.', [20, 35, 50, 70, 100], '20 damage|35 damage|50 damage, stronger push|70 damage|100 damage, also to those around'),
    hunter: m('M15', 2, 'Hunter Eye', 'More damage to bosses and elites.', [.08, .16, .24, .32, .45], '+8% to bosses and elites|+16% to bosses and elites|+24% to bosses and elites|+32% to bosses and elites|+45% to bosses and elites'),
    coil: m('M4', 3, 'Coil Accelerator', 'Shots fly faster and reach farther.', [.12, .24, .36, .48, .6], '+12% shot speed|+24% shot speed|+36% shot speed|+48% shot speed|+60% shot speed, +10% damage'),
    unstable: m('M5', 3, 'Unstable Charge', 'Enemies may explode when they die.', [.04, .08, .12, .16, .22], '4% chance|8% chance|12% chance|16% chance|22% chance, bigger blast'),
    coating: m('M6', 3, 'Cryo Coating', 'Any hit of yours may slow.', [.05, .1, .15, .2, .25], '5% chance|10% chance|15% chance|20% chance|25% chance, for twice as long'),
    pump: m('M8', 3, 'Crimson Pump', 'Each kill may repair some hull.', [.02, .04, .06, .08, .1], '2% to recover 1|4% to recover 1|6% to recover 1|8% to recover 1|10% to recover 2'),
    evasion: m('M9', 3, 'Evasion', 'A chance to dodge a whole hit.', [.04, .08, .12, .16, .2], '4% chance|8% chance|12% chance|16% chance|20% chance'),
    adrenal: m('M10', 3, 'Adrenal Matrix', 'The less hull you have left, the harder you hit.', [.12, .24, .36, .48, .65], 'Up to +12% damage|Up to +24% damage|Up to +36% damage|Up to +48% damage|Up to +65% damage'),
    salvage: m('M12', 3, 'Salvage Drone', 'Enemies drop credits and objects more often.', [.12, .24, .36, .48, .65], '+12% drops|+24% drops|+36% drops|+48% drops|+65% drops'),
    radar: m('M13', 3, 'Sweep Radar', 'Uncovers the map from farther away and marks secrets.', EYE, EYE.map((v, i) => `Map: +${pc(v - 1)}% reach${i > 8 ? ', marks every secret and chest' : i > 4 ? ', marks secrets nearby' : ''}`).join('|')),
    medic: m('M14', 3, 'Medical Drone', 'Repairs the hull little by little.', [.1, .2, .3, .4, .6], '0.1 hull per second|0.2 hull per second|0.3 hull per second|0.4 hull per second|0.6 hull per second'),
    targeting: m('M17', 3, 'Targeting Relay', 'The first hit on each enemy is much stronger.', [.25, .45, .65, .85, 1.2], '+25% first hit|+45% first hit|+65% first hit|+85% first hit|+120% first hit'),
    flywheel: m('M11', 4, 'Flywheel', 'You gain damage while nothing hits you. One hit resets it.', [.1, .18, .26, .34, .45], 'Up to +10% in 30 s|Up to +18% in 30 s|Up to +26% in 30 s|Up to +34% in 30 s|Up to +45% in 20 s'),
    lure: m('M16', 4, 'Decoy', 'Now and then you drop a decoy that enemies go after.', LURE, LURE.map((v, i) => `Every ${v} s, lasts ${i > 4 ? 3 : 2} s${i > 8 ? ', and blows up at the end' : ''}`).join('|')),
    calm: m('M18', 4, 'Calm Protocol', 'Fear rises more slowly.', [.08, .16, .24, .32, .45], '−8% fear|−16% fear|−24% fear|−32% fear|−45% fear'),
    stasis: m('M19', 4, 'Stasis Capsule', 'When you are hit, time stops for a moment.', [.4, .6, .8, 1, 1.4], '0.4 s|0.6 s|0.8 s|1 s|1.4 s, and clears the bullets near you'),
    recycler: m('M20', 4, 'Recycler', 'A weapon may reload at once when it fires.', [.03, .06, .09, .12, .16], '3% chance|6% chance|9% chance|12% chance|16% chance'),
  };

  // An evolution is written with five ranks. From the sixth to the tenth it grows from the fifth by these rules, and those ten are spread over its twenty levels (climb.js).
  const TOP_RANK = 20;
  const RANKS = 10;
  const WIDE = new Set(['reach', 'area', 'blast', 'len', 'wide', 'dist', 'size', 'pull']), MORE = new Set(['shots', 'chain', 'frags', 'rays', 'jumps', 'count']), SHARE = new Set(['absorb', 'part', 'share', 'odds', 'weak']), FIXED = new Set(['splits', 'copies', 'guns', 'tails', 'kinds', 'eats', 'ice', 'cold', 'walls', 'boss', 'again', 'twice', 'guard', 'stacks', 'spread', 'born', 'end', 'elite', 'shred']);
  function next(key, was, v, k) {
    if (typeof v !== 'number' || !v || FIXED.has(key)) return v; if (key === 'dmg' || key === 'slam') return trim(v * 1.2 ** k); if (key === 'heal') return trim(v * (1 + .14 * k)); if (WIDE.has(key)) return trim(v * (1 + .04 * k)); if (MORE.has(key)) return v + Math.round(v * .1 * k);
    if (key === 'life') return trim(v * (1 + .1 * k)); if (SHARE.has(key)) return Math.min(1, trim(v * (1 + .06 * k))); if (key === 'cd' || v < was) return v >= 12 ? Math.round(v * (1 - .06 * k)) : trim(v * (1 - .06 * k)); return Number.isInteger(v) && v > 1 ? Math.round(v * (1 + .1 * k)) : v === 1 && was === 0 ? v : trim(v * (1 + .1 * k));
  }
  const effect = by => by > 1.01 && by < 1.6 || by < .99 && by > .5 ? `${Math.round(Math.abs(by - 1) * 100)}% stronger effect` : 'stronger effect';
  function words(a, b) {
    const out = [], keys = Object.keys(b).filter(k => b[k] !== a[k]), some = f => keys.some(f); if (some(k => k === 'dmg')) out.push(`${b.dmg} damage`); if (some(k => k === 'cd')) out.push('more often'); if (some(k => MORE.has(k))) out.push('more hits'); if (some(k => WIDE.has(k))) out.push('bigger'); if (some(k => k === 'life')) out.push('lasts longer');
    const rest = keys.filter(k => !['dmg', 'cd', 'life'].includes(k) && !MORE.has(k) && !WIDE.has(k)); if (rest.length && out.length < 3) out.push(out.length ? 'stronger effect' : effect(b[rest[0]] / a[rest[0]])); const s = out.slice(0, 3).join(', ') || 'stronger effect'; return s[0].toUpperCase() + s.slice(1);
  }
  function grow(list) { for (const [id, f] of Object.entries(list)) { const [was, top] = f.ranks.slice(3, 5); for (let k = 1; f.ranks.length < RANKS; k++) { const r = Object.fromEntries(Object.entries(top).map(([key, v]) => [key, next(key, was[key], v, k)])); f.ranks.push(r); f.say.push(words(top, r)); } list[id] = climbRanks(f, TOP_RANK, words); } return list; }

  // The evolutions that came after the first seven, in their three levels: of two upgrades, of an evolution, and of an evolution of evolutions.
  // Both parts have to be at the top. `evo_` is a weapon that has already evolved. What each one does is in rules/evolutions.js.
  const e = (code, name, a, b, text, cols, say) => ({ code, name, of: [a, b], text, ranks: table(cols), say: say.split('|') });
  const AEGIS = [40, 50, 60, 68, 76, 83, 89, 94, 97, 99];
  const EVOLUTIONS = {
    // Two weapons, a weapon and a module, or two modules.
    vulcan: e('T2', 'Vulcan Storm', 'turret', 'haste', 'The turret speeds up while nothing hits you.', { most: [.35, .5, .65, .8, 1] }, 'Up to 35% faster|Up to 50% faster|Up to 65% faster|Up to 80% faster|Up to twice as fast'),
    firering: e('T3', 'Ring of Fire', 'turret', 'magnet', 'Four turrets circle the ship and fire outwards.', { dmg: [6, 8, 10, 13, 17], cd: [.2, .18, .16, .14, .12] }, '6 damage|8 damage, faster|10 damage, faster|13 damage, faster|17 damage, faster'),
    twin: e('A1', 'Twin Batteries', 'turret', 'cannon', 'Every so many turret rounds, the cannon fires a volley where the turret aims.', { need: [40, 35, 30, 25, 20], shots: [3, 4, 5, 6, 7], dmg: [20, 22, 25, 28, 32] }, '3 shots every 40 rounds|4 shots every 35 rounds|5 shots every 30 rounds|6 shots every 25 rounds|7 shots every 20 rounds'),
    crossfire: e('A2', 'Crossfire', 'turret', 'option', 'Wingmen aim where the turret aims. An enemy hit by both takes more damage.', { gain: [.4, .55, .7, .85, 1], rate: [.05, .1, .15, .2, .3] }, '+40% damage|+55% damage, faster wingmen|+70% damage, faster wingmen|+85% damage, faster wingmen|+100% damage, faster wingmen'),
    tesla: e('A3', 'Tesla Lance', 'laser', 'arc', 'Each enemy the laser pierces throws lightning at those around it.', { jumps: [1, 2, 3, 4, 5], dmg: [16, 19, 23, 27, 32], reach: [90, 100, 110, 120, 135] }, '1 jump, 16 damage|2 jumps, 19 damage|3 jumps, 23 damage|4 jumps, 27 damage|5 jumps, 32 damage'),
    prisms: e('A4', 'Prism Array', 'laser', 'pearl', 'The laser bounces off the pearls: each one sends a beam to the nearest enemy.', { rays: [2, 3, 4, 5, 6], dmg: [26, 30, 35, 41, 48] }, '2 beams, 26 damage|3 beams, 30 damage|4 beams, 35 damage|5 beams, 41 damage|6 beams, 48 damage'),
    horizon: e('A5', 'Event Horizon', 'field', 'pearl', 'The pearls run along the edge of the field and drag small enemies in.', { pull: [60, 80, 100, 120, 150], gain: [.1, .2, .3, .4, .55], wide: [.05, .1, .15, .2, .28] }, '+10% field damage|+20% field damage, stronger pull|+30% field damage, stronger pull|+40% field damage, stronger pull|+55% field damage, much wider'),
    emp: e('A6', 'EMP Warheads', 'missile', 'arc', 'Explosions switch enemies off. Bosses only slow down.', { life: [.4, .6, .8, 1, 1.2], wide: [0, .06, .12, .18, .25] }, '0.4 s|0.6 s, wider|0.8 s, wider|1 s, wider|1.2 s, wider'),
    staticstorm: e('A7', 'Static Storm', 'field', 'arc', 'The field charges with every hit. Full, it strikes everyone in sight.', { need: [60, 50, 42, 33, 25], dmg: [32, 38, 45, 54, 66] }, '32 damage every 60 hits|38 damage every 50 hits|45 damage every 42 hits|54 damage every 33 hits|66 damage every 25 hits'),
    pearlgun: e('A8', 'Pearl Artillery', 'cannon', 'pearl', 'The cannon launches the pearls: they pierce everything and come back.', { shots: [1, 2, 2, 3, 4], dist: [180, 200, 220, 240, 270], dmg: [40, 46, 54, 64, 78] }, '1 pearl, 40 damage|2 pearls, 46 damage|Farther, 54 damage|3 pearls, 64 damage|4 pearls, 78 damage'),
    golden: e('B1', 'Golden Salvo', 'missile', 'luck', 'Some missiles come out golden: five times the damage, and more crystals.', { odds: [.04, .06, .08, .1, .12] }, '4% of the missiles|6% of the missiles|8% of the missiles|10% of the missiles|12% of the missiles'),
    gravpearls: e('B2', 'Gravity Pearls', 'pearl', 'magnet', 'Pearls catch enemy bullets and throw them back.', { most: [1, 1, 2, 2, 3], dmg: [24, 32, 36, 46, 56] }, '1 bullet per pearl|32 damage|2 bullets per pearl|46 damage|3 bullets per pearl, 56 damage'),
    mechanics: e('B3', 'Repair Drones', 'option', 'hull', 'After a few seconds without a hit, the wingmen repair the hull.', { wait: [6, 5.2, 4.5, 3.7, 3], heal: [.002, .003, .004, .005, .006] }, '0.2% per second after 6 s|0.3% per second after 5.2 s|0.4% per second after 4.5 s|0.5% per second after 3.7 s|0.6% per second after 3 s'),
    lastlight: e('B4', 'Last Light', 'laser', 'hope', 'When you use the power of the ship, the laser sweeps the whole screen.', { dmg: [30, 38, 48, 60, 76], life: [1.2, 1.4, 1.6, 1.8, 2.2], back: [0, 5, 10, 15, 20] }, '30 damage|38 damage, returns 5% Hope|48 damage, returns 10% Hope|60 damage, returns 15% Hope|76 damage, returns 20% Hope'),
    slipstream: e('C1', 'Slipstream', 'speed', 'crit', 'Brushing past a bullet or an enemy makes every hit critical for a moment.', { life: [.6, .9, 1.2, 1.6, 2] }, '0.6 s|0.9 s|1.2 s|1.6 s|2 s'),
    phoenix: e('C2', 'Phoenix Shield', 'shield', 'hope', 'When a shield charge breaks, a wave of fire comes out.', { dmg: [60, 80, 105, 135, 175], reach: [110, 125, 140, 155, 180], hope: [3, 5, 7, 9, 12] }, '60 damage, +3 Hope|80 damage, +5 Hope|105 damage, +7 Hope|135 damage, +9 Hope|175 damage, +12 Hope'),
    secondchance: e('C3', 'Second Chance', 'hull', 'luck', 'A deadly hit may leave you with 1 hull. Once a minute at most.', { odds: [.2, .3, .4, .5, .6] }, '20% chance|30% chance|40% chance|50% chance|60% chance'),
    ram: e('C4', 'Battering Ram', 'armour', 'speed', 'At full speed you run small enemies over without being hurt.', { dmg: [40, 55, 75, 100, 135], size: [9, 11, 13, 15, 18] }, '40 damage|55 damage, larger enemies|75 damage, larger enemies|100 damage, larger enemies|135 damage, larger enemies'),
    archive: e('C5', 'Precursor Archive', 'luck', 'learn', 'Sometimes one more upgrade is offered when you level up.', { odds: [.1, .2, .3, .4, .5] }, '10% chance|20% chance|30% chance|40% chance|50% chance'),
    gravitywell: e('C6', 'Gravity Well', 'magnet', 'area', 'Crystals you have not picked up draw enemies together.', { pull: [36, 48, 60, 74, 90], reach: [70, 80, 90, 105, 125] }, 'Weak pull|Stronger pull|Stronger, wider pull|Stronger, wider pull|Strongest pull'),
    pendrone: e('N1', 'Penetration Dron', 'halo', 'saw', 'The drones hunt enemies: they shoot out at them and pierce all they cross.', { dmg: [42, 54, 68, 86, 110], reach: [220, 250, 280, 320, 370], size: [1, 1.1, 1.2, 1.35, 1.5] }, '42 damage|54 damage, farther|68 damage, bigger|86 damage, farther|110 damage, much bigger'),
    laserdrones: e('N2', 'Laser Drones', 'halo', 'laser', 'The drones discharge lasers in all directions.', { dmg: [22, 28, 35, 44, 56], len: [80, 95, 110, 130, 155], cd: [1.6, 1.45, 1.3, 1.1, .9] }, '22 damage|28 damage, longer|35 damage, faster|44 damage, longer|56 damage, much faster'),
    mirrors: e('E1', 'Hall of Mirrors', 'bouncer', 'piercing', 'At each bounce the laser is copied: one goes on, the other takes the opposite angle.', { copies: [1, 1, 2, 2, 9], gain: [0, .2, .2, .35, .35] }, 'Copies on the first bounce|+20% damage|Copies on the first two|+35% damage|Copies on every bounce'),
    reaction: e('E2', 'Chain Reaction', 'torpedo', 'unstable', 'Each enemy that dies in the torpedo blast becomes another explosion.', { odds: [.3, .45, .6, .8, 1], blast: [40, 40, 42, 44, 58] }, '30% chance|45% chance|60% chance|80% chance|Always, and bigger'),
    guillotine: e('E3', 'Guillotine', 'crescent', 'saw', 'The half moons spin like saws and stay for a moment where they cross.', { life: [1, 1, 1.5, 1.5, 2.5], dmg: [20, 25, 26, 28, 32], pull: [0, 0, 0, 90, 110], end: [0, 0, 0, 0, .1] }, 'They stay for 1 s|+25% damage|They stay for 1.5 s|They pull in small enemies|2.5 s, and finish off those below 10%'),
    skyfall: e('E4', 'Skyfall', 'javelin', 'coil', 'Javelins fall from beyond the screen and leave a burning crater.', { shots: [8, 10, 10, 13, 16], wide: [24, 24, 40, 40, 44], cd: [4, 3.8, 3.6, 3.4, 2.4] }, '8 javelins|10 javelins|Craters twice as wide|13 javelins|16 javelins, almost without a pause'),
    plague: e('E5', 'Plague', 'venom', 'longburn', 'The poison never ends, and passes to enemies nearby.', { spread: [1, 2, 2, 3, 3], gain: [0, 0, .3, .3, .3], weak: [0, 0, 0, 0, .25] }, 'Spreads to 1|Spreads to 2|+30% poison damage|Spreads to 3|The poisoned take 25% more from everything'),
    blackout: e('E6', 'Blackout', 'grenade', 'arc', 'Each grenade switches off a piece of the screen: nobody fires there, and lightning runs free.', { life: [1.5, 2, 2, 3, 4], wide: [58, 58, 76, 78, 84], boss: [0, 0, 0, 0, 1] }, '1.5 s|2 s|+30% area|3 s|4 s, and half works on bosses'),
    trawler: e('E7', 'Trawler', 'net', 'magnet', 'The net drags its catch behind the ship and sweeps up crystals.', { most: [4, 6, 6, 9, 14], slam: [0, 0, 60, 70, 90] }, 'Drags 4|Drags 6|Slams them against walls|Drags 9|Drags 14'),
    ossuary: e('E8', 'Ossuary', 'bonelance', 'armour', 'Each hit you take drives lances into the air around you.', { shots: [3, 4, 4, 6, 8], dmg: [44, 48, 62, 66, 76], guard: [0, 0, 0, 0, 1] }, '3 lances|4 lances|+30% damage|6 lances|8 lances, and they stop bullets'),
    hungrymaw: e('E9', 'Hungry Maw', 'mawcannon', 'pump', 'The mouth also bites small enemies. Each bite repairs hull.', { cd: [2, 1.5, 1.5, 1, 1], heal: [1, 1, 2, 2, 2], size: [12, 12, 12, 12, 19] }, 'One bite every 2 s|Every 1.5 s|Repairs twice as much|Every second|Bites larger enemies'),
    deepbloom: e('E10', 'Deep Bloom', 'jelly', 'lure', 'Jellyfish attract enemies. When they fade, two smaller ones are born.', { born: [1, 1, 2, 2, 3], gain: [0, 0, 0, .3, .3], wide: [0, .25, .25, .25, .25] }, 'One generation|+25% reach|Two generations|+30% damage|Three generations'),
    porcupine: e('E11', 'Porcupine Protocol', 'quillburst', 'quills', 'When you are hit all the quills fly out, and come back hurting again.', { shots: [20, 28, 28, 36, 50], dmg: [26, 28, 36, 38, 44] }, '20 quills|28 quills|+30% damage|36 quills|50 quills'),
    executioner: e('E12', 'Executioner', 'chain', 'crit', 'The lash is far stronger against whoever has lost half its health.', { gain: [2, 2.3, 2.6, 3, 3.5], again: [0, 0, 0, 0, 1] }, 'Damage ×2|Damage ×2.3|Damage ×2.6|Damage ×3|Damage ×3.5, and repeats if it kills'),
    winter: e('E13', "Winter's Edge", 'shuriken', 'coating', 'Frozen enemies become blocks that stop bullets, and break into splinters.', { ice: [1.5, 2, 2, 3, 3], frags: [4, 4, 6, 6, 10], cold: [0, 0, 0, 0, 1] }, 'Blocks for 1.5 s|2 s|6 splinters|3 s|10 splinters that freeze'),
    blacktide: e('E14', 'Black Tide', 'acidwave', 'area', 'The wave fills the screen from top to bottom and never weakens.', { gain: [.2, .2, .4, .4, .5], shred: [.2, .3, .3, .3, .35], back: [0, 0, 0, 1, 1], twice: [0, 0, 0, 0, 1] }, '+20% damage|−30% armor|+40% damage|It comes back|Two waves'),
    wildfire: e('E15', 'Wildfire', 'ember', 'haste', 'Each enemy that dies burning lets out its own ring of fire.', { reach: [42, 42, 62, 62, 95], dmg: [18, 23, 25, 27, 32], fast: [0, 0, 0, .12, .15] }, 'Small ring|+25% damage|Medium ring|Fire speeds up your weapons|Full ring'),
    supernova: e('E16', 'Supernova Pair', 'suns', 'hope', 'When you use the power of the ship, the suns crash in front of you.', { dmg: [240, 310, 320, 390, 460], blast: [130, 130, 135, 145, 420], back: [4, 4, 2, 2, 1.5] }, 'Medium burst|+30% damage|They are born again sooner|+60% damage|It fills the screen'),
    raid: e('E17', 'Carpet Raid', 'bomber', 'radar', 'The radar marks crowds and the bomber goes straight for them.', { spots: [2, 3, 3, 4, 6], gain: [0, 0, .3, .3, .4], walls: [0, 0, 0, 0, 1] }, '2 targets|3 targets|+30% damage|4 targets|6 targets, and breaks walls'),
    untouchable: e('E18', 'Untouchable', 'flywheel', 'evasion', 'Dodging no longer ends the streak: it feeds it, and leaves an image that explodes.', { gain: [.03, .04, .05, .05, .07], blast: [50, 50, 50, 100, 100], most: [.3, .4, .5, .5, 9] }, '+3% for each dodge|+4% for each dodge|+5% for each dodge|Blast twice as big|+7%, without a limit'),
    secondwind: e('E19', 'Second Wind', 'adrenal', 'medic', 'Below a third of the hull repairs multiply, and you keep the extra damage while you heal.', { gain: [2, 2.5, 2.5, 3, 4], keep: [0, 0, 5, 5, 12] }, 'Repairs ×2|Repairs ×2.5|Keeps the damage 5 s|Repairs ×3|Repairs ×4, keeps the damage 12 s'),
    magazine: e('E20', 'Infinite Magazine', 'extrabarrel', 'recycler', 'Each time a weapon reloads at once, it fires one more projectile for a few seconds.', { life: [3, 4, 4, 5, 6], most: [2, 2, 3, 3, 5] }, '3 s, up to +2|4 s|Up to +3|5 s|6 s, up to +5'),
    // Asked by the author (0.75.0): the field no longer only weakens the shots, it denies them, up to 99 in a hundred. Its ten ranks are written one by one (`whole`).
    aegis: { ...e('E21', 'Aegis of the Veil', 'field', 'armour', 'Shots may die at the edge of the field, without touching the ship.', {}, AEGIS.map(n => `${n}% of the shots die`).join('|')), ranks: AEGIS.map(n => ({ odds: n / 100 })), whole: true },
    // Evolutions of evolutions.
    collapse: e('S1', 'Collapsing Star', 'darkmatter', 'megareload', 'Dark bursts grow with every hit. At the end they collapse and explode.', { grow: [.3, .45, .6, .8, 1.1], dmg: [60, 80, 105, 135, 180] }, '60 damage at the end|80 damage, grows more|105 damage, grows more|135 damage, grows more|180 damage, twice as wide'),
    darkmirror: e('S2', 'Dark Mirror', 'darkmatter', 'reflector', 'Each hit you take opens dark bursts on whoever is nearest.', { shots: [1, 2, 3, 4, 5], gain: [1, 1.15, 1.3, 1.5, 1.8] }, '1 burst|2 bursts|3 bursts|4 bursts|5 bursts'),
    harvest: e('S3', 'Dark Harvest', 'megamagnet', 'darkmatter', 'Enemies killed by dark energy leave crystals that open it again when you take them.', { odds: [.05, .1, .15, .2, .25] }, '5% chance|10% chance|15% chance|20% chance|25% chance'),
    reactor: e('S4', 'Living Reactor', 'megamagnet', 'lifesupport', 'Every so many crystals repairs hull and sends out a pulse that fills the screen.', { need: [100, 85, 70, 55, 40], heal: [.02, .025, .03, .035, .04], dmg: [50, 60, 75, 95, 120] }, 'Every 100 crystals, 2% hull|Every 85 crystals|Every 70 crystals, 3% hull|Every 55 crystals|Every 40 crystals, 4% hull'),
    mirrordrive: e('S5', 'Mirror Drive', 'reflector', 'dynamic', 'At full speed, the ship throws back the bullets that pass near it.', { reach: [36, 42, 48, 56, 66], rate: [4, 6, 8, 11, 16], dmg: [26, 34, 42, 52, 66] }, '4 bullets per second|6 per second, farther|8 per second, farther|11 per second, farther|16 per second, farther'),
    perpetual: e('S6', 'Perpetual Engine', 'dynamic', 'megareload', 'The distance you fly without stopping also speeds up your weapons.', { most: [.3, .4, .5, .65, .8] }, 'Up to +30%|Up to +40%|Up to +50%|Up to +65%|Up to +80%'),
    symbiotic: e('S7', 'Symbiotic Hull', 'lifesupport', 'reflector', 'Part of the damage the reflector absorbs becomes hull.', { part: [.1, .15, .2, .27, .35] }, '10% of it|15% of it|20% of it|27% of it|35% of it'),
    voidcluster: e('S8', 'Void Cluster', 'cluster', 'darkmatter', 'The last micro-missiles of each cluster leave a dark burst that pulls enemies in and hurts them.', { odds: [.1, .2, .3, .4, .5], dmg: [12, 16, 21, 28, 38], pull: 130 }, '10% of them, 12 damage|20% of them, 16 damage|30% of them, 21 damage|40% of them, 28 damage|50% of them, 38 damage'),
    endlesssalvo: e('S9', 'Endless Salvo', 'cluster', 'megareload', 'The last branch may launch a whole missile that starts again.', { odds: [.1, .15, .2, .27, .35] }, '10% chance|15% chance|20% chance|27% chance|35% chance'),
    skarrhstorm: e('S10', 'Skarrh Storm', 'evo_cannon', 'megareload', 'The fan opens until it goes all the way round the ship.', { shots: [8, 11, 14, 17, 20] }, '8 shots|11 shots|14 shots|17 shots|20 shots'),
    blacksun: e('S11', 'Black Sun Lance', 'evo_laser', 'darkmatter', 'The beam leaves a dark scar in the air that keeps exploding.', { life: [1, 1.5, 2, 2.5, 3], dmg: [12, 15, 19, 24, 31] }, '1 s, 12 damage|1.5 s, 15 damage|2 s, 19 damage|2.5 s, 24 damage|3 s, 31 damage'),
    stormskin: e('S12', 'Storm Skin', 'evo_arc', 'reflector', 'Each hit you take discharges lightning over the whole screen.', { dmg: [70, 90, 115, 145, 190], cd: [3, 2.5, 2, 1.5, 1] }, '70 damage, every 3 s|90 damage, every 2.5 s|115 damage, every 2 s|145 damage, every 1.5 s|190 damage, every second'),
    veilcrown: e('S13', 'Crown of the Veil', 'evo_pearl', 'dynamic', 'Pearls that stop bullets recharge the shield. With a full shield, the crown widens.', { charge: [.08, .12, .16, .22, .3], wide: [.1, .18, .26, .35, .5] }, 'Crown 10% wider|18% wider, recharges more|26% wider, recharges more|35% wider, recharges more|50% wider, recharges more'),
    ghosts: e('S14', 'Ghost Squadron', 'evo_option', 'dynamic', 'The wingmen leave ghosts that repeat your path and fire.', { count: [1, 2, 2, 3, 4], share: [.4, .5, .6, .7, .8] }, '1 ghost, 40% damage|2 ghosts, 50% damage|60% damage|3 ghosts, 70% damage|4 ghosts, 80% damage'),
    maelstrom: e('S15', 'Veil Maelstrom', 'evo_field', 'megamagnet', 'The field drags crystals and enemies. Each crystal widens it for a moment.', { pull: [50, 70, 90, 110, 140], most: [.15, .22, .3, .4, .55] }, 'Up to 15% wider|Up to 22% wider|Up to 30% wider|Up to 40% wider|Up to 55% wider'),
    kaleidoscope: e('F1', 'Kaleidoscope', 'mirrors', 'magazine', 'Lasers also bounce off each other. Where two cross, another one is born.', { most: [12, 16, 16, 22, 30], gain: [0, 0, .3, .3, .4] }, 'Up to 12 lasers|Up to 16 lasers|+30% damage|Up to 22 lasers|Up to 30 lasers'),
    criticalmass: e('F2', 'Critical Mass', 'reaction', 'cluster', 'Explosions add up: each one inside another makes it bigger.', { most: [5, 8, 8, 12, 20], gain: [.1, .1, .13, .13, .14] }, 'Adds up to 5|Adds up to 8|+30% damage|Adds up to 12|Adds up to 20'),
    pandemic: e('F3', 'Pandemic', 'plague', 'blacktide', 'Each enemy that dies poisoned starts a new wave of poison.', { reach: [45, 45, 65, 65, 100], dmg: [22, 28, 30, 32, 38], stacks: [1, 1, 1, 2, 2] }, 'Small waves|+25% damage|Medium waves|Poison builds twice as fast|Full waves'),
    abyss: e('F4', 'Electric Abyss', 'blackout', 'deepbloom', 'The screen goes dark and lightning hunts in it. Nobody can fire.', { life: [4, 5, 5, 5, 7], cd: [20, 20, 20, 16, 16], dmg: [36, 36, 47, 50, 58] }, '4 s every 20|5 s|+30% damage|Every 16 s|7 s'),
    leviathanheart: e('F5', 'Leviathan Heart', 'hungrymaw', 'secondwind', 'Each bite raises your maximum hull for the rest of the run.', { gain: [.2, .2, .3, .3, .5], most: [40, 60, 60, 90, 140] }, '+0.2 for each bite, up to +40|Up to +60|+0.3 for each bite|Up to +90|+0.5 for each bite, up to +140'),
    carnival: e('F6', 'Red Carnival', 'guillotine', 'executioner', 'Chains and blades spin together around the ship. Each kill speeds them up.', { most: [.3, .45, .45, .6, 1], wide: [14, 14, 20, 20, 22], dmg: [30, 33, 37, 42, 50] }, 'Up to 30% faster|Up to 45% faster|Wider|Up to 60% faster|Up to twice as fast'),
    solarcrown: e('F7', 'Solar Crown', 'wildfire', 'supernova', 'The suns stay with the ship like a crown. Each ring of fire feeds them.', { most: [.3, .45, .45, .6, 1], dmg: [26, 29, 32, 37, 46], eats: [0, 0, 1, 1, 1] }, 'They grow up to 30%|Up to 45%|They burn bullets|Up to 60%|Up to twice as big'),
    glacier: e('F8', 'Glacier Tomb', 'winter', 'ossuary', 'Lances freeze what they pierce and raise a wall of ice that moves with you.', { life: [2, 3, 3, 4, 99], dmg: [0, 0, 30, 36, 46], cd: 7 }, 'Wall for 2 s|3 s|It hurts on contact|4 s|It stays while nothing hits you'),
    ghostengine: e('F9', 'Ghost Engine', 'untouchable', 'dynamic', 'At full speed the ship turns into a ghost: it flies through bullets and enemies, and hurts them.', { life: [1, 1.5, 1.5, 2, 3], cd: [6, 6, 6, 6, 5], dmg: [50, 55, 74, 78, 92] }, '1 s every 6|1.5 s|+40% damage|2 s|3 s every 5'),
    eclipse: e('F10', 'Total Eclipse', 'raid', 'skyfall', 'It covers the light: bombs and javelins fall in the shadow all over the screen.', { life: [3, 4, 4, 4, 6], cd: [25, 25, 25, 20, 20], dmg: [60, 60, 78, 80, 95] }, '3 s every 25|4 s|+30% damage|Every 20 s|6 s'),
    // The third level.
    protocol: e('U1', 'Devourer Protocol', 'collapse', 'reflector', 'Each kill feeds the ship. Full, it turns into a devourer: it bites, runs over small enemies and heals.', { life: [6, 8, 10, 12, 14], need: [400, 350, 300, 250, 200], dmg: [70, 80, 95, 115, 140] }, '6 s, 400 kills|8 s, 350 kills|10 s, 300 kills|12 s, 250 kills|14 s, 200 kills'),
    voyage: e('U2', 'Eternal Voyage', 'reactor', 'dynamic', 'While you keep moving, crystals recharge the shield. With a full shield, they repair hull.', { charge: [.05, .07, .09, .12, .16], heal: [.05, .08, .11, .15, .2] }, '0.05 hull per crystal|0.08 hull per crystal|0.11 hull per crystal|0.15 hull per crystal|0.2 hull per crystal'),
    endlesslight: e('G1', 'Light Without End', 'kaleidoscope', 'wildfire', 'Lasers no longer fade. Each kill adds another, and those left over gather in a sun ahead of the ship.', { most: [40, 40, 50, 50, 60], gain: [0, .25, .25, .5, .6], walls: [0, 0, 0, 0, 1] }, '40 lasers|+25% damage|50 lasers|+50% damage|60 lasers, bigger sun'),
    crunch: e('G2', 'Big Crunch', 'criticalmass', 'darkmatter', 'A black hole swallows the screen and spits it out.', { cd: [40, 40, 32, 32, 24], dmg: [420, 550, 570, 700, 850] }, 'Every 40 s|+30% damage|Every 32 s|+60% damage|Every 24 s'),
    extinction: e('G3', 'Extinction', 'pandemic', 'trawler', 'One marked enemy is the origin: if it dies, all of its kind in sight die with it.', { cd: [30, 25, 25, 20, 20], dmg: [0, 0, 90, 110, 140], kinds: [1, 1, 1, 1, 2] }, 'Every 30 s|Every 25 s|Also hurts the rest|Every 20 s|Two kinds at once'),
    stormgod: e('G4', 'Storm God', 'abyss', 'megareload', 'The ship is the storm: lightning for each enemy in sight, without a pause.', { cd: [1.2, 1.2, .9, .9, .6], dmg: [30, 38, 40, 44, 50], again: [0, 0, 0, 1, 1] }, 'Every 1.2 s|+25% damage|Every 0.9 s|They jump again|Every 0.6 s'),
    livingleviathan: e('G5', 'Living Leviathan', 'leviathanheart', 'reflector', 'The ship comes alive: it grows a tail that strikes and devours larger enemies.', { tails: [1, 1, 1, 1, 2], dmg: [46, 60, 64, 70, 84], len: [90, 90, 140, 140, 150], elite: [0, 0, 0, .15, .2] }, 'Short tail|+30% damage|Long tail|Devours wounded elites|Two tails'),
    knives: e('G6', 'Dance of Knives', 'carnival', 'untouchable', 'While nothing touches you, the carnival opens to the edge of the screen.', { time: [30, 25, 25, 18, 12], gain: [0, 0, .3, .3, .4], keep: [0, 0, 0, 0, .5] }, 'Opens in 30 s|25 s|+30% damage|18 s|12 s, and a hit closes only half of it'),
    dawn: e('G7', 'Dawn', 'solarcrown', 'lifesupport', 'The sun rises: hits heal you, and everyone in sight burns.', { life: [4, 5, 5, 7, 10], cd: [30, 30, 25, 25, 20], dmg: [30, 34, 38, 44, 54] }, '4 s every 30|5 s|Every 25 s|7 s|10 s every 20'),
    frozenhorizon: e('G8', 'Frozen Horizon', 'glacier', 'horizon', 'Time freezes in a circle around the ship: bullets and enemies stop as they come in.', { reach: [70, 88, 88, 132, 136], gain: [0, 0, .5, .5, .5], burst: [0, 0, 0, 0, 70] }, 'Small circle|+25% reach|Stopped enemies take 50% more|+50% reach|They burst when they leave'),
    betweenworlds: e('G9', 'Between Worlds', 'ghostengine', 'slipstream', 'Your reflection flies on the other side of the screen and repeats all you do.', { share: [.4, .5, .5, .7, 1], swap: [0, 0, 90, 90, 45] }, 'Reflection with 40% damage|50% damage|Takes a deadly hit for you every 90 s|70% damage|100% damage, every 45 s'),
    armageddon: e('G10', 'Armageddon', 'eclipse', 'twin', 'Giant cannons come in from the edges of the screen and fire with yours.', { guns: [1, 2, 2, 3, 4], dmg: [80, 80, 104, 108, 125] }, 'One cannon|Two cannons|+30% damage|Three cannons|Four cannons'),
  };

  // Modules: they improve the whole ship while a run lasts. Each one has ten levels.
  const MODULE_SLOTS = 6;
  // Seconds between two pulls of the magnet over the whole screen, at each of its levels.
  const SWEEP = [0, 0, 0, 0, 0, 0, 20, 17, 14, 11, 8];
  const MODULES = {
    hull: { name: 'Hull', text: 'The ship takes more punishment.', say: Array(10).fill('+12.5 hull') },
    armour: { name: 'Armor', text: 'Every hit hurts less.', say: Array(10).fill('−0.75 damage taken per hit') },
    shield: { name: 'Shields', text: 'A thicker shield: hits wear it down before they reach the hull.', say: Array(10).fill('+0.3 shield cells, recharges faster') },
    speed: { name: 'Engines', text: 'The ship moves faster.', say: Array(10).fill('+4.5% speed') },
    damage: { name: 'Base Damage', text: 'All weapons hit harder.', say: Array(10).fill('+5% damage') },
    crit: { name: 'Critical', text: 'You find the weak spots.', say: Array(10).fill('+2.5% critical chance') },
    haste: { name: 'Fire Rate', text: 'All weapons reload sooner.', say: Array(10).fill('−3.5% reload time') },
    area: { name: 'Area', text: 'Bigger beams, blasts and fields.', say: Array(10).fill('+5% area') },
    magnet: { name: 'Magnet', text: 'Pulls in experience crystals.', say: Array.from({ length: 10 }, (_, i) => `+${(i + 1) * 30}% reach${SWEEP[i + 1] ? `. Pulls in the whole screen every ${SWEEP[i + 1]} s` : ''}`) },
    luck: { name: 'Luck', text: 'Rare upgrades show up more often.', say: Array(10).fill('+7.5% rare upgrades') },
    learn: { name: 'Learning', text: 'You level up sooner.', say: Array(10).fill('+5% experience') },
    hope: { name: 'Hope', text: 'Your ship power charges sooner.', say: Array(10).fill('+6% Hope') },
    ...GEAR,
  };
  // Evolutions of two upgrades: modules, weapons or one of each. When both reach the tenth level this one is offered. They stay as they are and the
  // evolution adds ranks of its own, written here in five and spread over twenty by data/ranks.js: `ranks[i]` holds its values at rank i+1 and `say[i]` what is shown.
  // To add one: a line here, what it does in rules/fusions.js, an icon in draw/art.js and how it looks in draw/fusion-show.js.
  const FUSIONS = grow({
    megamagnet: { name: 'Mega Magnet', of: ['luck', 'magnet'], text: 'Every experience crystal you pick up sends out a pulse that damages enemies.', ranks: [{ dmg: 9, reach: 72 }, { dmg: 14, reach: 88 }, { dmg: 20, reach: 104 }, { dmg: 28, reach: 122 }, { dmg: 38, reach: 142 }], say: ['Pulse: 9 damage', 'Pulse: 14 damage, wider', 'Pulse: 20 damage, wider', 'Pulse: 28 damage, wider', 'Pulse: 38 damage, wider'] },
    reflector: { name: 'Energy Reflector', of: ['hull', 'armour'], text: 'Absorbs part of every hit and throws it back at the nearest enemy. It chains to others.', ranks: [{ absorb: .15, chain: 4 }, { absorb: .2, chain: 8 }, { absorb: .26, chain: 12 }, { absorb: .32, chain: 16 }, { absorb: .4, chain: 20 }], say: ['Absorbs 15%, hits 4 enemies', 'Absorbs 20%, hits 8 enemies', 'Absorbs 26%, hits 12 enemies', 'Absorbs 32%, hits 16 enemies', 'Absorbs 40%, hits 20 enemies'] },
    darkmatter: { name: 'Black Matter', of: ['damage', 'crit'], text: 'Critical hits open a burst of dark energy that stays there and keeps exploding.', ranks: [{ dmg: 10, area: 34, life: 2 }, { dmg: 15, area: 40, life: 2.5 }, { dmg: 21, area: 46, life: 3 }, { dmg: 28, area: 53, life: 3.5 }, { dmg: 37, area: 60, life: 4 }], say: ['10 damage per blast for 2 s', '15 damage for 2.5 s, wider', '21 damage for 3 s, wider', '28 damage for 3.5 s, wider', '37 damage for 4 s, wider'] },
    lifesupport: { name: 'Advanced Life Support', of: ['hope', 'learn'], text: 'Every experience crystal you pick up repairs the hull.', ranks: [{ heal: .0001 }, { heal: .0002 }, { heal: .0003 }, { heal: .0004 }, { heal: .0005 }], say: ['0.01% of the hull per crystal', '0.02% of the hull per crystal', '0.03% of the hull per crystal', '0.04% of the hull per crystal', '0.05% of the hull per crystal'] },
    dynamic: { name: 'Dynamic Shields', of: ['speed', 'shield'], text: 'The farther you fly without stopping, the faster your shields recharge.', ranks: [{ most: .5 }, { most: .9 }, { most: 1.3 }, { most: 1.7 }, { most: 2.2 }], say: ['Up to 50% faster', 'Up to 90% faster', 'Up to 130% faster', 'Up to 170% faster', 'Up to 220% faster'] },
    cluster: { name: 'Cluster Launchers', of: ['missile', 'option'], text: 'Your wingmen launch missiles that burst into micro-missiles, and those burst again.', ranks: [{ dmg: 24, splits: 2, blast: 22 }, { dmg: 30, splits: 3, blast: 25 }, { dmg: 37, splits: 4, blast: 28 }, { dmg: 45, splits: 5, blast: 32 }, { dmg: 56, splits: 5, blast: 38 }], say: ['24 damage, bursts 2 times', '30 damage, bursts 3 times, wider', '37 damage, bursts 4 times, wider', '45 damage, bursts 5 times, wider', '56 damage, bursts 5 times, much wider'] },
    megareload: { name: 'Mega Reload', of: ['area', 'haste'], text: 'Each area attack that hits several enemies adds 0.1% fire rate and area for the rest of the run.', ranks: [{ most: .15 }, { most: .2 }, { most: .25 }, { most: .3 }, { most: .4 }], say: ['Up to +15%', 'Up to +20%', 'Up to +25%', 'Up to +30%', 'Up to +40%'] },
    ...EVOLUTIONS,
  });
  const FAR = 2400; // Distance without stopping at which Dynamic Shields give their most: 150 tiles.

  // The enemies of each place, drawn by the author (art/bestiario). Three for each one: small, medium and large.
  // `art`: its picture. `size`: width and height in units; its body comes from there. `mind`: how it moves and attacks (rules/bestiary.js).
  // `spot`: only one point of it can be hurt, that turns round its hull (rules/bestiary.js). `most`: how many of them at once. `look`: colour of its shots. `lays`: what it gives birth to.
  const foe = (art, w, h, mind, hp, dmg, speed, xp, more = {}) => {
    const r = Math.max(7, Math.round(h * .36)), half = w * .43 - r, n = Math.max(1, Math.ceil(half * 2 / (r * 1.7)) + 1);
    return { art, size: [w, h], r, hp, dmg, speed, xp, mind, ...(half > r * .5 ? { parts: Array.from({ length: n }, (_, i) => Math.round(-half + i * half * 2 / (n - 1))) } : {}), ...more };
  };
  const V = { veil: true, look: 'veil' };
  const BESTIARY = {
    // Threshold Station.
    redeye: foe('01-red-eye', 30, 26, 'pulse', 13, 8, 58, 2, { most: 8 }), fork: foe('02-fork', 51, 27, 'charge', 34, 11, 62, 3), rampart: foe('03-rampart', 76, 38, 'twin', 105, 13, 36, 8, { guard: true, most: 4 }),
    // Asteroid Belt.
    crusher: foe('04-crusher', 44, 22, 'charge', 32, 12, 64, 3), auger: foe('05-auger', 60, 26, 'ram', 58, 15, 50, 4, { most: 8 }), quarry: foe('06-quarry', 82, 39, 'mines', 115, 13, 34, 8, { most: 4 }),
    // Inside the Star-Eater, and the Maw.
    rasp: foe('07-rasp', 40, 16, 'wave', 15, 10, 82, 2, { ...V }), bonemaw: foe('08-bone-maw', 64, 32, 'charge', 56, 14, 60, 4, { ...V, most: 9 }), hatchery: foe('09-hatchery', 83, 39, 'mother', 78, 14, 32, 9, { ...V, lays: 'rasp', most: 4, spot: true }),
    // Veil Storm.
    shardling: foe('10-shard', 47, 24, 'ram', 30, 13, 66, 3, { ...V, most: 12 }), iris: foe('11-iris', 62, 31, 'sway', 62, 13, 46, 5, { ...V, most: 7 }), geode: foe('12-geode', 90, 49, 'fan', 90, 16, 34, 10, { ...V, most: 4, spot: true }),
    // Crystal Hollow.
    shears: foe('13-shears', 43, 15, 'charge', 28, 12, 74, 3, { ...V }), glider: foe('14-glider', 63, 31, 'wave', 50, 12, 72, 4, { ...V, most: 10 }), iceberg: foe('15-iceberg', 98, 40, 'twin', 150, 15, 34, 10, { ...V, most: 4 }),
    // Precursor Forge.
    saw: foe('16-saw', 39, 24, 'wave', 34, 14, 80, 3, { turns: [.35, .5, .3] }), kiln: foe('17-kiln', 74, 24, 'ray', 72, 13, 42, 6, { look: 'gold', most: 5 }), smelter: foe('18-smelter', 84, 47, 'mines', 96, 16, 32, 10, { most: 4, spot: true }),
    // Orbital Garden.
    briar: foe('19-briar', 36, 19, 'ram', 17, 11, 70, 2, { most: 14 }), flytrap: foe('20-flytrap', 62, 28, 'charge', 52, 13, 56, 4, { most: 9 }), orchard: foe('21-orchard', 81, 42, 'mother', 112, 12, 30, 8, { lays: 'briar', most: 4 }),
    // Eclipse Temple: the Frozen Hour, and visitors in the storm.
    horus: foe('22-horus', 51, 23, 'twin', 48, 13, 60, 4, { most: 8 }), umbra: foe('23-umbra', 60, 36, 'ray', 78, 14, 40, 6, { look: 'gold', most: 4 }), ziggurat: foe('24-ziggurat', 98, 49, 'fan', 102, 17, 28, 11, { most: 3, spot: true }),
    // Amber Hive.
    lancet: foe('25-lancet', 40, 21, 'ram', 24, 12, 78, 2, { most: 14 }), sickle: foe('26-sickle', 55, 30, 'charge', 54, 14, 66, 4, { most: 9 }), horn: foe('27-horn', 78, 33, 'mother', 130, 15, 34, 9, { lays: 'lancet', most: 4 }),
    // Data Vault: the Precursor Vault, and visitors in the forge.
    checksum: foe('28-checksum', 30, 23, 'pulse', 30, 11, 62, 2), vector: foe('29-vector', 66, 30, 'ray', 66, 13, 52, 5, { look: 'green', most: 4 }), stack: foe('30-stack', 86, 42, 'twin', 150, 15, 32, 10, { most: 4 }),
    // Abyssal Reef.
    urchin: foe('31-urchin', 37, 25, 'burst', 36, 13, 52, 3, { ...V, most: 10 }), lure: foe('32-lure', 60, 29, 'charge', 62, 15, 62, 5, { ...V, most: 9 }), helix: foe('33-helix', 91, 40, 'sway', 93, 15, 34, 10, { ...V, most: 4, spot: true }),
    // Ship Graveyard.
    mauler: foe('34-mauler', 35, 20, 'ram', 18, 12, 74, 2, { most: 14 }), hook: foe('35-hook', 66, 32, 'charge', 58, 14, 54, 4, { most: 8 }), mutiny: foe('36-mutiny', 112, 50, 'barrage', 165, 16, 26, 11, { most: 3 }),
  };

  // Written by scripts/midboss.py from the author's package. `span`: how wide its hull is, in units of the author's stage; `weak`: its weak point, from its middle, when it is 100 wide; `parts`: hull, arm and core, each with its width, its height and where its pin is, in parts of it.
  const MID_FRAMES = {
    1: { span: 91, weak: [10, 2], parts: [[639, 349, 0.5, 0.5], [517, 278, 0.88, 0.75], [260, 261, 0.5, 0.5]] }, // Cernícalo
    2: { span: 95, weak: [0, 1], parts: [[652, 445, 0.5, 0.5], [527, 184, 0.848, 0.5], [242, 241, 0.5, 0.5]] }, // Alcaide
    3: { span: 94, weak: [-26, 9], parts: [[733, 377, 0.5, 0.5], [378, 369, 0.51, 0.5], [326, 122, 0.9, 0.55]] }, // Triscador
    4: { span: 110, weak: [14, 3], parts: [[805, 339, 0.5, 0.5], [427, 330, 0.87, 0.52], [262, 270, 0.5, 0.5]] }, // Estacha
    5: { span: 99, weak: [-33, -2], parts: [[791, 408, 0.5, 0.5], [418, 377, 0.84, 0.36], [254, 103, 0.5, 0.5]] }, // Partemédulas
    6: { span: 91, weak: [7, 6], parts: [[730, 472, 0.5, 0.5], [515, 217, 0.08, 0.46], [175, 178, 0.5, 0.5]] }, // Vesícula
    7: { span: 112, weak: [-15, 2], parts: [[819, 392, 0.5, 0.5], [511, 350, 0.086, 0.86], [232, 136, 0.5, 0.5]] }, // Silicato
    8: { span: 95, weak: [-26, 0], parts: [[657, 456, 0.5, 0.5], [472, 480, 0.5, 0.5], [254, 277, 0.5, 0.5]] }, // Diapasón
    9: { span: 109, weak: [-38, 4], parts: [[746, 369, 0.5, 0.5], [402, 323, 0.82, 0.5], [335, 120, 0.5, 0.5]] }, // Morrena
    10: { span: 96, weak: [-38, 5], parts: [[716, 364, 0.5, 0.5], [497, 411, 0.07, 0.91], [290, 321, 0.5, 0.5]] }, // Cencellada
    11: { span: 103, weak: [5, 8], parts: [[728, 405, 0.5, 0.5], [519, 203, 0.88, 0.53], [173, 163, 0.5, 0.5]] }, // Tizón
    12: { span: 90, weak: [-3, 0], parts: [[682, 489, 0.5, 0.5], [495, 259, 0.89, 0.5], [248, 250, 0.5, 0.5]] }, // Inductor
    13: { span: 96, weak: [-16, 4], parts: [[758, 468, 0.5, 0.5], [420, 308, 0.09, 0.77], [275, 276, 0.5, 0.5]] }, // Zarzafauce
    14: { span: 100, weak: [-15, 2], parts: [[820, 425, 0.5, 0.5], [412, 423, 0.08, 0.9], [281, 173, 0.5, 0.5]] }, // Sépalos
    15: { span: 123, weak: [-2, 9], parts: [[785, 308, 0.5, 0.5], [467, 400, 0.15, 0.85], [304, 78, 0.5, 0.5]] }, // Ibis áureo
    16: { span: 90, weak: [-9, 0], parts: [[598, 485, 0.5, 0.5], [494, 483, 0.5, 0.5], [289, 244, 0.5, 0.5]] }, // Antumbra
    17: { span: 89, weak: [-34, 0], parts: [[775, 468, 0.5, 0.5], [470, 409, 0.05, 0.94], [382, 304, 0.93, 0.5]] }, // Prefecta
    18: { span: 101, weak: [18, 0], parts: [[783, 372, 0.5, 0.5], [437, 401, 0.05, 0.95], [304, 257, 0.5, 0.5]] }, // Melífera
    19: { span: 108, weak: [9, 0], parts: [[819, 366, 0.5, 0.5], [389, 224, 0.89, 0.5], [249, 175, 0.5, 0.5]] }, // Custodio K
    20: { span: 90, weak: [-39, 0], parts: [[692, 532, 0.5, 0.5], [442, 150, 0.89, 0.5], [251, 255, 0.5, 0.5]] }, // Hexacódigo
    21: { span: 119, weak: [-37, 4], parts: [[802, 341, 0.5, 0.5], [420, 436, 0.09, 0.83], [249, 200, 0.5, 0.5]] }, // Resaca
    22: { span: 102, weak: [-27, -3], parts: [[747, 497, 0.5, 0.5], [528, 300, 0.89, 0.5], [176, 176, 0.5, 0.5]] }, // Nacarón
    23: { span: 114, weak: [5, -9], parts: [[747, 380, 0.5, 0.5], [410, 230, 0.92, 0.58], [251, 141, 0.5, 0.5]] }, // Reducto
    24: { span: 96, weak: [-27, 1], parts: [[747, 402, 0.5, 0.5], [414, 390, 0.8, 0.4], [260, 260, 0.5, 0.5]] }, // Reclamante
  };

  // The ships of the middle, by the author («Midboss»): two for each place, that wait on the way of its side-scrolling stage and roam its region.
  // Their pieces are in midboss-frames.js; how they move, in rules/mid-pose.js; what they do, in rules/mid-acts.js; how both get into the game, in rules/midboss.js.
  // `size`: how large they are, over the author's own measures, and `shot`, the same for what they throw. `pace`: how fast their clock runs with a ship that is fast enough (rules/tempo.js): the ships of the author's own trial fly almost three times faster than these.
  // `rest`: until when they only look for their place. `skin`, `core`: how much of a blow they feel on their hull, and on their weak point while it is open, 5.6 times as much, as the author has it. `reach`: how far from that point a blow still counts.
  // `turns`: how many of them before one leaves, in a side-scrolling stage. `share`: part of what an enemy of its kind does that each blow takes, in a region: what flies, and the rest. `pull`: speed with which an anchor drags the ship, over the author's.
  // `gap`: in a region, how far from the ship it looks for its place, and from where to where it is good enough; `v`: how fast it goes there.
  const MID = { size: 1.25, shot: 1, pace: .72, rest: .95, skin: .5, core: 2.8, reach: 20, turns: 6, share: [.8, 1.25], pull: .3, gap: 340, near: 200, far: 430, level: 34, v: 118 };
  // `name`, `place`: its place among the stages and the regions. `tone`: the colour of its light (draw/energy.js); `ray`: of its rays. `call`: what is heard when it attacks.
  const S = (name, tone, ray, call, light) => ({ name, tone, ray, call, light });
  const ALL = [
    S('Kestrel', 'red', 'red', 'lunge', [1.8, .5, .3]), S('Castellan', 'cyan', 'rift', 'shot', [.4, 1.2, 1.8]), S('Sawset', 'orange', 'red', 'lunge', [1.7, .9, .3]), S('Hawser', 'orange', 'gold', 'clawshot', [1.7, .9, .3]),
    S('Marrowsplitter', 'orange', 'red', 'lunge', [1.7, .7, .4]), S('Vesicle', 'green', 'acid', 'spit', [.9, 1.6, .3]), S('Silicate', 'rose', 'rose', 'lash', [1.5, .6, 1.7]), S('Diapason', 'violet', 'rose', 'spit', [1.1, .7, 1.8]),
    S('Moraine', 'cyan', 'rift', 'shatter', [.5, 1.3, 1.7]), S('Rime', 'cyan', 'rift', 'spit', [.7, 1.2, 1.7]), S('Firebrand', 'orange', 'gold', 'ember', [1.9, .8, .3]), S('Inductor', 'gold', 'gold', 'arc', [1.7, 1.1, .4]),
    S('Bramblemaw', 'rose', 'rose', 'sprout', [1.6, .7, 1.1]), S('Sepal', 'gold', 'gold', 'spit', [1.6, 1.2, .5]), S('Golden Ibis', 'gold', 'gold', 'slash', [1.7, 1.3, .6]), S('Antumbra', 'gold', 'gold', 'lash', [1.7, 1.2, .5]),
    S('Prefect', 'gold', 'gold', 'lunge', [1.7, 1, .3]), S('Mellifera', 'gold', 'gold', 'spit', [1.7, 1.1, .3]), S('Custodian K', 'cyan', 'rift', 'spit', [.5, 1.3, 1.7]), S('Hexcode', 'rose', 'rose', 'lash', [1.6, .6, 1.3]),
    S('Undertow', 'cyan', 'rift', 'slash', [.6, 1.1, 1.7]), S('Nacreon', 'green', 'green', 'spit', [.7, 1.6, 1.4]), S('Redoubt', 'red', 'red', 'missile', [1.8, .7, .4]), S('Claimant', 'green', 'green', 'gravity', [.4, 1.6, 1.3]),
  ];
  const MIDS = Object.fromEntries(ALL.map((s, i) => { const n = i + 1; return [n, { n, id: 'mid' + String(n).padStart(2, '0'), art: String((i >> 1) + 1).padStart(2, '0'), ...MID_FRAMES[n], ...s }]; }));
  // Who they are among the enemies: heavy ones, like the gunships (data/enemies.js). In a region they hold more the further it is, as everybody.
  const MID_FOES = Object.fromEntries(Object.values(MIDS).map(s => [s.id, { name: s.name, hp: 760, r: 22, dmg: 18, speed: 60, xp: 40, elite: true, mid: s.n, veil: [3, 4, 5, 7, 8, 9, 11].includes(+s.art) }]));
  // The two of a place, by the art of its stage (data/lane.js).
  // The sky city has none of its own yet: two are lent to it, those that look most like its guards. The crystal desert took the place of the stage of the other two, and they stay.
  const LENT = { '13': [2, 19], '14': [7, 8] };
  const midsOf = art => (LENT[art]?.map(n => MIDS[n]) || Object.values(MIDS).filter(s => s.art === art)).map(s => s.id);

  // The cannons of each place, in pixels. Support: width, height and where its axis is. Barrel: the same, and its mouth. Written by scripts/modules.py.
  const RIGS = {
    '01': { base: [416, 217, 210, 72], barrel: [569, 201, 467, 110, 4, 105] },
    '02': { base: [416, 219, 211, 72], barrel: [565, 198, 468, 107, 5, 102] },
    '03': { base: [416, 221, 211, 72], barrel: [577, 210, 477, 110, 5, 113] },
    '04': { base: [421, 218, 211, 71], barrel: [575, 230, 479, 138, 5, 135] },
    '05': { base: [422, 227, 213, 71], barrel: [576, 235, 477, 118, 5, 121] },
    '06': { base: [423, 214, 213, 73], barrel: [574, 207, 475, 115, 6, 110] },
    '07': { base: [411, 225, 210, 75], barrel: [561, 211, 456, 124, 4, 117] },
    '08': { base: [429, 228, 213, 73], barrel: [555, 188, 455, 104, 5, 98] },
    '09': { base: [431, 231, 216, 75], barrel: [559, 222, 455, 130, 5, 125] },
    '10': { base: [429, 226, 216, 75], barrel: [555, 204, 455, 125, 5, 109] },
    '11': { base: [425, 224, 215, 74], barrel: [556, 211, 458, 122, 4, 114] },
    '12': { base: [431, 220, 217, 73], barrel: [557, 204, 459, 117, 5, 112] },
  };

  // The shape of the loose pieces of each place: width and height of the drawing, and 48 × 48 bits. Written by scripts/modules.py.
  const SHAPES = {
    '01/rotor': { w: 297, h: 285, bits: 'AAAAAAAAAAAA/wAAAAAD/gAAAAAP+AAAAAB/8AAAAAH/4AAAAAf/wAAAAAf/wmAAAA////AAAh////wABh////4ADh////4ADj////8AHj////+AHz/////gH3/////wH//////4H//////4H//////8H//////+H/////4OH/////8CH/////8AP/////+AP//////AP//////AH//////gH//////gH//////gD//////gB//////gAf/////AQP/////AYP/////AP//////AP/////+AH/////8AD/////8AA////34AAf///j4AAH///D4AAB//+DwAAAfn8DgAAAAH8DgAAAAHwGAAAAAPgEAAAAAeAAAAAAAAAAAA' },
    '02/rotor': { w: 298, h: 287, bits: 'AAAAAAAAAAAJ/wAAAAA//8AAAAB//AAAAAD/+AAAAAj/4AAAAA3/8YAAAx////4AAx////wABz////gADz////gADz////4AHz////+AH//////AH//////gH//////wH//////4H//////8H//////8H//////8H/////++H/////+Gf/////+Cf//////AP//////gP//////gH//////gH//////gH//////gB//////gAf/////wQf/////wcf////8wP/////8AP/////8AH/////8AD/////8AB/////8AAf////8AAP////kAAB//8fgAAA//4fAAAB//AeAAABgeA8AAAAAcA4AAAAAYBwAAAAAADAAAAAAAAAAA' },
    '03/rotor': { w: 300, h: 293, bits: 'AAAAAAAAAAAD/gAAAABv/4AAAAD//gAAAAD/+AAAAAX/4AAAAI//wAAAAY//wMAAA4//49wABx////gABz////+ADz/////AHz/////gHz/////wP//////wP//////4P//////4P//////8P//////8P//////+P/////8+P/////4OP/////4GP/////4Cf/////+AH//////AD/////+AP/////8AD/////+AA//////AB//////AAP////8AQH////8AcH////+AP//////AH//////AD/////5AB/////4AA/////wAAP////wAAD//wfgAAAHtg/gAAAGJg/AAAAAYB+AAAAAAB4AAAAAADwAAAAAAHAAAAAAAAAAA' },
    '04/rotor': { w: 311, h: 296, bits: 'AAAAAAAAAAAB/wAAAAAP/4AAAAB//gAAAAD/+AAAAAT/4AAAAA//4AAAAI//4fgAAQ////AAAx////8ABx////4ADx////4ADx////+ADx/////AH//////gH//////wP//////wP//////4P//////8P//////8P/////48H/////4eH/////4Gf/////+CP//////AH//////gH//////gP/////+wH//////AD//////AAP/////gAP/////gAH/////wIP/////AP//////AH/////+AD/////+AB/////8AAf///j8AAP///j4AABf//D4AAAP3+DwAAAMH8DwAAAAP8DgAAAAfwHAAAAB/AEAAAAD8AAAAAAAAAAAA' },
    '05/rotor': { w: 290, h: 288, bits: 'AAAAAAAAAAAB+AAAAAAA/wAAAAAAf8AAAAPAf+AAAA/gP/AAAD/4D/gAAH/8D/wAAP/+B/4AA///B/4AB///h/8AD///x/4AH///x/4AH///x/4AP4P/5/4MOID///4MSAB///4OAAD///wOAB////geAH////g+Af////A+B////+B+D////8P+P////8P+f//////+f//////+P//////+P//////8P+P////8P+P////8P4f////kP4f////APw////9APg///wpAPg/5/wAAHA/5/4AAHB/5/+AAHB/4//gQDA/4f//wDA/4P//gBA/8P/+AAA/8H/8AAAf8F/4AAAH+AGQAAAH/AEQAAAC/wAQAAAAD4AAAAAAAAAAA' },
    '06/rotor': { w: 299, h: 299, bits: 'AAAAAAAAAAAD+AAAAAAA/wAAAAAAf8AAAAcAP+AAAB/wH/AAAH/4H/gAAf/+D/gAA//+D/wAB//+D/wAD///D/wAH///j/4AH///j/4IP///3/wIOB////wMYAP///wMQAH///geAAH///geAD////A+Av////B+B////+H+D//////+H//////+H//////+P//////+P//////+f//////8f//////4f/P////4f+P////wf4f////gfgf//wAAfg///4AAPA///8AAPA/9//AMPB/4//w4GB/4///4GB/4f//wCB/4P//gCB/4P//AAA/4P/+AAA/8H/4AAAf8A/gAAAP+AAAAAAH/AAAAAAB/gAAAAAAfwAAAAAAAAAAA' },
    '07/rotor': { w: 297, h: 295, bits: 'AAAAAAAAAAAD+AAAAAAA/wAAAAIAf4AAAMMQP+AAAP/wH+AAAP/4D+AAA//+D/wAB///D/wAB///D/wAD///D/gAH///j/gIH///n/wIPG//n/4MMAf///wMQAP///gMQAH///gcAAH///A+AZ///+A+Af///+D+Af///8H+H//////8H//////8D//////8H//////+H//////4f//////4P//////wP/H////4P+H///+YP0P///+AfAP//4EAPAf//8AAOAf//8AAMB/+/+AAMA/8f/gEEAf8f//4EAf8P//wAAf8H//gAA/8D//AAB/8D/8AAAP8DP4AAAH8AEAAAAH+AAAAAAF/AAAAAAAfgAAAAAAH4AAAAAAAAAAA' },
    '08/prop0': { w: 561, h: 554, bits: 'AAAAAAAAAAABgAAAAAADwAAAAAADwAAAAAAH4AAAAAAH4AAAAAAP8AAAAAAP8AAAAAAf8AAAAAAf+AAAAAAf+AAAAAA/+AAAAAA//AAAAAB//gAAAAB//gAAAAD//gAAAAD//wAAAAD//wAAAAD//wAAAAP//8AAAAP//8AAAAf//8AAAAf//+AAAAf//+AAAAf//+AAAA////AAAA////AAAA////AAAB////gAAB////gAAD////wAAD////wAAH////4AAP////8AAP////8AAf////+AAf////+AAf/////AA//////AA//////AA//////gB//////gD//////wH//////4P//////8P//////8f//////+////////' },
    '08/prop1': { w: 561, h: 528, bits: 'AAAP4AAAAAA//AAAAAD//wAAAgP//4BAAgf//8BAAw///+BAAw////DAC5////nQDf////nQDf////+wB//////gB//////gD//////wB//////wB//////gB//////gA//////gAf////+AAf/////AAP////8AAP////8AAn////5AAn////5ABn////5gBj////xgBj////xgDh////hwDh////hwDg////BwHgf//+BwHwP//8D4HwH//4D4HwB//gD4H4B//gH4H8B//gPwD8H//wPwD+P//8fwB////+/gB//////gB//////gB//////gB//////gB//////gD//////wP//////8f//////+f//////+////////' },
    '08/prop2': { w: 568, h: 517, bits: 'AAAAAAAAAAAAAAAAAAAAgAAAAAAAgAAAAAAAAAAAAAAA4AAAAAAH/gAAAAAf44AAAAB/gM4AAAD8gH8AAAPwgH8AAAPggfYAAAfDgxwAAA+MjBgAAB8HmBgAAB4f/AwAAD4c4AwAADw/wAxABnw/4SxABnx/+AxgDn///8xgDn4//8xgDn//+PhwHnv/+LhwHnj/8TzwHnnf//jwHnuH//DwHj8DyHDwHj4BsGDwDx4D4MHwDx4fgcHgD4/+g4PgB5/whgPAB87AjAfAA+A48A+AA/ADgB+AAfwAgH+AAf4AgP8AAf8Bwf8AAf+H8/8AAb/P+/+AA//D4/+AB//////AD//////wH//////wP//////8f//////+////////' },
    '08/prop3': { w: 577, h: 535, bits: 'AAAAAAAAAAACQAAAAAACQAAAAAAGYAAAAAAGYAAAAAAGYAAAAAAGYAAAAAAGYAAAAAAGYAAAAAAGYAAAAAAecAAAAAAmZAAAAABGYAAAAAAOYgAAAACOcAAAAACOcQAAAACecQAAAAH+fwAAAACeeQAAAACeeQAAAACeeAAAAAAeegAAAAB+fAAAAAA+fAAAAAA+fAAAAAA+fAAAAAA+fAAAAAB+fAAAAAB+fgAAAAB+fgAAAAD+fwAAAAH+fwAAAAH+f4AAAAP+f8AAAAf+f+AAAA/+f/AAAB/+f/AAAB/+f/gAAB/+f/gAAB/+f/gAAB/+f/gAAD/+f/wAAP/+f/4AD//////wH//////4H//////4f//////+////////' },
    '08/prop4': { w: 589, h: 507, bits: 'AAABgAAAAAABgAAAAAADwAAAAAAH4AAAAAAP8AAAAAAf+AAAAAAf+AAAAAA//AAAAAA//AAAAAA//AAAAAA//AAAAAG//YAAAAe//cAAAA+//eAAAA////AAAB////gAAB////gAAB////gAAB////gAAB////gAAH////wAAP////8AAf////+AA//////AA//////AA//////AA//////AA//////AA//////AA//////AB//////gD//////wH//////4H//////4H//////4H//////4H//////4H//////4H//////4P//////8P//////8P//////8P//////8P//////8P//////8f//////+f//////+////////' },
    '08/prop5': { w: 579, h: 523, bits: 'AAAAAAAAEAAAAAAACAAAAAAADAAAAAAADgAAAAAADgAAAAAABwAAAAAAB4AAAAAAQ8AAAAAAY+AAAAAAcfAAAAAAOPgAAAAAHn4AAAAAD78AADAAF/+AAPwAH//gAwMAD//4AgEAB//+BDCAA///xHiAAf//+PxADH///vxAB5/////AA/////8AAP////6AAH////6AAAf///8AAAf///4AAD////4AAA////4AAAAf//8AAAB///8AAAD3//+AAAAP//+AAAAb///AAAAD///AAAAH///AAAAH///gAAAP/f/gAAAf/f/gAAA//f/gAAB//f/gAAH//f/gAAf//f/gD//////4H//////4H//////4f//////+////////' },
    '08/prop6': { w: 552, h: 544, bits: 'AAAAAABAAAAAAADAAAAAAAGAAAAAAAOAAAAAAAeAAAAAAAeAAAAAAA8AAAAAAB8AAAAAAB8AAAAAAD8AAAAAAH4AAAAAAH4AAAAAAP4AAAAAAf4AAAAAAfwAAAAAA/wAAAAAB/wAAAAAB/wAAAAAD/wAAAAAH/gAAAAAH/gAAAAAP/gAAAAAf/gAAAAAf/gAAAAA//wAAAAB//gAAAAD//gAAAAH//gAAAAP//gAAAAf//AAAAAf//AAAAA///AAAAB///AAAAD///AAAAH///AAAAP///AAAAc///AAAA4///AAAAx///AAABz///AAADn///gAAHv///gAAPP///wAAf////+AD//////wH//////4f//////+////////' },
    '08/rotor': { w: 299, h: 298, bits: 'AAAAAAAAAAAH+AAAAAAB/wAAAAAA/8AAAB/Af+AAAH/wP/AAAf/4P/gAA//+H/gAB//+H/wAD//+D/wAD//+D/wAH///D/wgP///D/wwPAf/n/w4MAH///w4YAD///w8QAB///g8AHj///g+Af///+B+B////8B+D////4D+H////4P+P//////+P//////+f//////+f//////+f//////8f+H////8f8H////4f4H////wfwP//n/gfg///j8APh///gAAPh///wAAPB/4/4AAHB/w/+AYHB/w///4DB/w///wBB/w///gBB/4f//AAB/4P/+AAA/4H/8AAAf8B/wAAAf+AfAAAAP/AAAAAAD/gAAAAAA/4AAAAAAAAAAA' },
    '09/rotor': { w: 287, h: 291, bits: 'AAAAAAAAAAAfwAAAAAAD/AAAAAAB/gAAAAAAf8AAAAAAP+AAAAPAP+AAAA/8H/gAAD//H/wAAD//D/4AAP//D/4QAf//z/4YA///z/4YB/////4cD/////4cH/////4cHwf///4eOAP///weYAP///w+QA////h+AP////j+Af/////+Af/////+A//////+B//////+D//////+D//////4D//////4B//////wD//////wD//////gD+f///4AD8f//+AAD4f///ACB4f///wMBwf////8Bwf////4Awf/f//gAwf/P//AAQf/H/8AAIH/D/wAAAD/gHAAAAD/gAAAAAB/wAAAAAAf4AAAAAAP+AAAAAAB/wAAAAAAAAAA' },
    '10/rotor': { w: 306, h: 289, bits: 'AAAAAAAAAAB/4AAAAAH//AAAAAA//gAAAAAP/4AAAAAH/4AAAAAB/4AAAAAA/8AAAH/g/+CAAP/wf/DAAf/4f/DgB//+f/DgD//+f/DwD/////D4H/////D4H////+H4P////+H8P////+P8fg///8f8eAf////8cAf////8YB/////8QH/////8AP/////4A//////wA//////wB//////gB//////gB/////4AB/////gAD////+AGH/////AOD/n////8D+H////8D+H////8D8H////wB8H/3//wB8P/j//wA8P/h//AAcH/h/+AAcH/wf4AAMD/wAAAAEB/4AAAAAA/8AAAAAA//AAAAAAf/4AAAAAD/wAAAAAAAAAA' },
    '11/rotor': { w: 296, h: 294, bits: 'AAAAAAAAAAAf4AAAAAB//AAAAAH//wAAAAGf/wAAAAMH/4AAAAMB/8AAAAEB/8AAAAAA/8PAADwA/8PwAP/g/8BwA//4/+B4A//4/+B4B////+B8D////+B8H////+D+H////8H+P////8P+P////8/+f//////+eA/////+cAP////+YAf////8YB/////8YH/////4IH/////4AP/////gA/////+AA/////wAA/////gGB/////gGB/////gGB/////8OB/x////+B/h////8B/B////8B/B/5//4A+B/4f/wA+B/4P/gAeA/8D+AAOA/8AAAAOA/+BAAAHAP/BAAADwP/xAAAAAH//AAAAAB/+AAAAAA/4AAAAAAAAAA' },
    '12/rotor': { w: 296, h: 302, bits: 'AAAAAAAAAAAf+AAAAAB//AAAAAAf/4AAAAAD/8AAAAAB/8AAAAAA/8AAAH/A/+AAAf/g//AAA//4//AwB//8//AwD//+//A4H/////A8P/////A8P/////B8f/////D+eD///+H+YA///8P+QAf//8/+AD/////+AP/////+A//////+B//////8D//////8H//////4P//////gP//////gP//////AP/////wAf/////gAf+f///gGf4f///4Ofwf////+fgf////8fA/////8PA/////4PB//P//wGB//H//wGB//D//gDAf/B/8AAAf/AP4AAAP/AAAAAAP/gAAAAAP/wAAAAAD/4AAAAAAf/gAAAAAP/AAAAAAAAAAA' },
    '05/colmillo-jefe': { w: 244, h: 672, bits: 'AAAAAAAAAAAEAAAAAAAEAAAAAAAOAAAAAAAOAAAAAAAOAAAAAAAfAAAAAAAfAAAAAAAfAAAAAAA/gAAAAAA/gAAAAAA/wAAAAAB/wAAAAAB/wAAAAAB/4AAAAAD/4AAAAAD/8AAAAAH/8AAAAAH/+AAAAAH/+AAAAAP//AAAAAP//AAAAAf//gAAAAf//gAAAA///wAAAA///wAAAB///4AAAB///8AAAD///8AAAD///+AAAH////AAAH////AAAP////gAAf////wAA/////4AA/////4AB/////8AB/////+AB//////AD//////AD//////gH//////wH//////wP//////4f//////8P//////+B//////gAA/wAAAA' },
    '06/colmillo-jefe': { w: 508, h: 585, bits: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAwAAAAAADgAAAAAAPgAAAAAAfAAAAAAB+AAAAAAH+AAAAAAf8AAAAAB/8AAAAAD/4AAAAAH/4AAAAAP/4AAAAAf/4AAAAA//4AAAAB//4AAAAD//4AAAAB//8AAAAB//+AAAAB//+AAAAB//+AAADB//8AAACD//8QAAAH//9gAAA////AAAH////AAAH////AAAP////AAAf///+AAA////+AAB////+AAD////8AAD////8AAH////8AAP////8AAP////+AAf/////AAf/////gAf/////4Af//////8f///////f///////f///////////////' },
    '10/colmillo-jefe': { w: 410, h: 614, bits: 'AAAAAAAAAAAAAAAAAAAB///gAAAD//4AAAAH/+AAAAD//4AAAAH//gAAAAf//AAAAA//4AAAAA//gAAAAD//AAAAAH/+AAAAAP/8AAAAAf/4AAAAA//wAAAAA//wAAAAB//gAAAAD//AAAAAB//AAAAAB/+AAAAAD/+AAAAAD/+AAAAAH/+AAAAAP/+AAAAAP/+AAAAAP/+AAAAAP/+AAAAAP//AAAAAH//AAAAAD//gAAAAB//wAAAAB//4AAAAA//8AAAAA///AAAAAf//wAAAAf//4AAAAD//4AAAAB//8AAAAB///wAAAAf//4AAAAH//+AAAAD//+AAAAB///AAAAB///AAAAAP//AAAAAB/+AAAAAAf8AAAAAAAAAA' },
    '11/espina': { w: 408, h: 816, bits: 'AAAAAAAAAAAAAGAAAAAAA4AAAAAADwAAAAAAPAAAAAAAeAAAAAAB8AAAAAAD8AAAAAAHwAAAAAAPwAAAAAA/gAAAAAB/AAAAAAD/gAAAAAD/AAAAAAH+AAAAAAP/gAAAAAP+AAAAAAf8AAAAAA//AAAAAA/+AAAAAA/8AAAAAB//AAAAAD/+AAAAAD/8AAAAAB//gAAAAB//AAAAAD//AAAAAB//gAAAAA//gAAAAB//gAAAAD//4AAAAD//4AAAAB//8AAAAAf//AAAAAf//wAAAAf//wAAAA///gAAAB///gAAAAf//4AAAAf//8AAAAf//+AAAA///+AAAA///wAAAAP//gAAAAD//AAAAAA/8AAAAAACAAAAAAAAAAAA' },
    '12/esquirla': { w: 763, h: 381, bits: 'AAAAAAAAAAAAAAAeAAAAAAA8AAAAAAD4AAAAAADwAAAAAAHwAAAAAAPwAAAAAAPgAAAAAAHgAAAAAAHgAAAAAAP8AAAAABP8AAAAACf4AAAAAH/wAAAAAH/wAAAAAP/gAAAAAP/gAAAAI//AAAAAb//AAAAA///AAAAA///AAAAD///gAAAf///gAAG////gAAP////gAA////9AAD////8AAH////4AA/////4AD/////4AD/////4AH////+QAP////+QAP////+wAAf////AAA////5AAB///+wAAD5//8AAAAB3/8AAAABH/8AAAABD/4AAAACD9wAAAACDIwAAAAAGAwAAAAAEAwAAAAAEAAAAAAAAAAAAAAAAAAAAA' },
    '12/fragmento': { w: 763, h: 381, bits: 'AAAAAAAAAAMcAAAAAAZ+AAAAAAx8ABwAABz4AHgAAB/8CPAwAD/+GfB4AB//OPh+AB//cP/+AL/5c//8Af/49//8A//z///8H//3///4H//////4P//////4E//////wB//////wB//////wD//////wH//////4P//////4P//////4P//////4H//////4H//7///4D//z///8B//z///8B//z//+EB//z//+AB//j//+AB//3//8AD///3/8AD/9/3/+AH/87///AP/8z//uAP/85/+GAH/M5/+CAD+MY/8CAB+OI/kAAA+GI/AAAAeDI+AAAAOBF4AAAAOABwAAAAGABgAAAAGABAAAAADAAAAAAABAAAAAAAAAAAAAA' },
    '12/mandibula': { w: 290, h: 869, bits: 'AAAAAAAAAAAAQAAAAAAAwAAAAAABwAAAAAADgAAAAAAHgAAAAAAHgAAAAAAPwAAAAAAP4AAAAAAfwAAAAAAf4AAAAAAf4AAAAAA/wAAAAAA/8AAAAAA/4AAAAAA/4AAAAAA/+AAAAAB/8AAAAAB/8AAAAAB//gAAAAB/+AAAAAB/+AAAAAB//gAAAAD//4AAAAH//wAAAAP//wAAAAP//4AAAAf//4AAAA///4AAAAf//8AAAAP//+AAAAP//+AAAAf//8AAAAf//4AAAA///4AAAA///gAAAAH//AAAAAD//AAAAAB/+AAAAAAf8AAAAAAf4AAAAAAf8AAAAAA/+AAAAAAf8AAAAAA/+AAAAAA/+AAAAAAf8AAAAAAAAAAA' },
  };

  // The stage of the crystal desert: «Mar de Vidrio», the twelve stretches of the author (glass-map.js) put one after another (rules/glass.js), what is seen behind them (draw/glass-show.js), its crystals (rules/mirrors.js) and its boss (rules/lane-reliquary.js).
  const VIEW = 544 / 960;
  const GLASS = {
    // Its sand and its crystals at 60 % of the size of his viewer, as the floors of all the other stages. What is behind, the colossi, keeps the size of the viewer (`view`): they are far away, and nobody can touch them.
    k: VIEW * .6, view: VIEW, step: 1920, deep: 960,
    // Each crystal is now and then larger than that, by one of these; `high`: units, at most. `apart`: units left between one and the next. Near the place of a ship of the middle only those up to `low` units stand. `clear`: units without any at the beginning, and in front of the boss.
    by: [1, 1.2, 1, 1.42], high: 300, apart: 44, low: 114, clear: [520, 760],
    hall: { n: 'bisel', x: 32, h: 342, base: 927 }, // the only crystal before the boss, as in his viewer: pixels from the middle of the screen to its left side
    // The light of each crystal, and its name among those of draw/energy.js.
    hues: { ambar: 'gold', corona: 'gold', rubi: 'red', ascua: 'red', bisel: 'green', jade: 'green' }, tones: { ambar: '#ffe08c', corona: '#ffb33d', rubi: '#ff3158', ascua: '#ff5d52', bisel: '#8dffbb', jade: '#43ffbd' },
  };
  // What a crystal does, as the author laid down: it sends back every attack made of energy, whoever fired it, at the angle at which it came, and what it has sent back hurts anybody: the ship, the one who fired it, or whoever is in the way. What it has gone through resounds in all the planes at once, so that no armour counts against it.
  // `most`: times that the same one can bounce; `own`: how much more a shot of the ship does after it; `foe`: what one of the enemies does to the others, before what the stage adds; `tail`: units that a ray still goes, at least, after each bounce; `beat`: seconds between two burns of a ray; `lit`: seconds that the crystal shines.
  // A torpedo blows up against it: one blast of its own and a brighter one, of the colour of the crystal, that hurts nobody.
  const MIRROR = { most: 9, own: 2, foe: 34, ray: 26, tail: 640, beat: .1, bright: 30 };
  // Who lives there, drawn by the author. Width and height in units.
  const GLASS_FOES = {
    sunwasp: foe('glass-avispa', 40, 25, 'ram', 22, 12, 74, 2), sunlance: foe('glass-lanza', 52, 25, 'charge', 52, 14, 66, 4), warden: foe('glass-custodio', 62, 43, 'fan', 130, 16, 32, 10),
  };
  // The boss: a living crystal shut in a casket with a face on each side. All in the pixels of his viewer, from the middle of its upper edge, with the ship on the left; `at`: where that point is, from the middle of the screen and from its top. `come`: seconds that it takes to arrive.
  // Only what hits the face that looks at the ship, on its eyes (`eyes`: how far to the left, and from where to where), wears it out. Then the casket turns, `turn` seconds, opens underneath, `gate`, and stays open for `open`; only what a crystal has sent up through that slot (`gap`: half of it, `lip`: how deep) reaches the crystal inside (`core`: its middle and its two radii).
  // `face`: what each face holds, in parts of the whole life. With half of its life gone it shuts at once. `hull`: half of its width, seen from the side and from the front.
  // Its rules are in rules/lane-reliquary.js and its drawing in draw/reliquary-show.js, apart: the author will change how it looks (a ring with the faces, around the crystal), not what it does.
  const RELIQUARY = {
    k: VIEW, at: [300, 43], size: [806, 542], hull: [385, 249], come: 2.6, face: .9, turn: 1.14, gate: .65, open: 5.2, eyes: [210, 124, 332], eye: [-343, 189], gap: 88, lip: 348, core: [0, 444, 34, 65],
    // From the eyes of both faces, every `every` seconds, in each of its two phases: a line that aims for `warn`, stops aiming `lock` before it fires, and burns for `hot`. `r`: how much of it hurts; `wide`: how thick it is drawn.
    ray: { every: [4.6, 3.6], warn: 1.05, lock: .4, hot: .5, r: 6, wide: 15 },
    // The face of the light. From the ground at its feet a beam combs the stage, from one angle to the other and back, in `sweep` seconds; whoever is in it (`half`: radians to each side) for `found` seconds is found: the light stops there, `aim`, and then comes the discharge, `burn` seconds, `r` units to each side. Meanwhile things fall all over the screen: one every `bomb`, announced `fuse` seconds before.
    light: { from: -425, arc: [3.2, 4.66], sweep: 4.6, half: .07, found: .26, aim: .62, burn: .55, r: 21, wide: 62, rest: 1.4, bomb: [1.1, .8], fuse: 1, blast: 31 },
    // The face of the dark. A hole that opens somewhere on the screen, grows in `grow` seconds and pulls at the ship for `life`, `pull` units a second at most, up to `reach`; its middle, `r`, hurts. Another one comes after `gap`. Its eyes fire several rays at once, `rays`, `fan` radians apart, and bursts of shots, each time in another pattern.
    dark: { life: 6.4, gap: 2.1, grow: 1.1, r: 17, see: 46, reach: 430, pull: 92, rays: [2, 3], fan: .3, shots: [2.5, 1.9] },
  };
  RIGS['14'] = RIGS['08']; SHAPES['14/rotor'] = SHAPES['08/rotor']; // its cannons, lent by the way of the eclipse: gold, with a sun on them

  // How fast they rise, all of it together: a quarter slower since 0.75.0, as the author asked.
  const RATE = .75;
  // Threat: enemies grow stronger with the clock. One level every THREAT seconds.
  const THREAT = 45, REGION_TIME = 150 * RATE; // strength that a region adds, in seconds of this clock
  // The regions are mazes and take longer than that: the clock of the enemies goes this much slower than that of the run.
  const DRAG = .45 * RATE, STRIDE = 72 * RATE; // and what each region crossed adds to it
  const LATE = 1080; // Seconds in a region before the Reaper comes for the ship. After the arrow that helps whoever is lost (rules/guide.js), so that it is of use.
  // By second, and by level of threat. A small ship takes two or three blows from the start. From LONG seconds on their life grows in a straight line, and from level HARD their blows grow half as fast.
  const LONG = 620, HARD = 14, life = t => 2.1 + t / 72 + (t / 128) ** 2;
  // While the shield holds, this part of a blow still reaches the hull. Armour never takes off more than `armour` of a blow.
  const LEAK = .25, PLATED = .65;
  // Late in a run the clock of the enemies runs faster and faster: from second SURGE.from, `k` for each second beyond, squared. A ship that lasts an hour is no longer ahead of them.
  const SURGE = { from: 900, k: 2.2e-4 * RATE };
  const felt = n => n < HARD ? n : HARD + (n - HARD) * .5; // from level HARD each one counts half
  const RISE = { hp: t => t < LONG ? life(t) : life(LONG) * (1 + (t - LONG) / 260), blow: n => 1 + .056 * felt(n), swift: n => 1 + .014 * felt(n), speed: .018, haste: .035, champion: .018, most: .22, boss: .14 };

  // The waves start slow and far away. With each level of threat, up to the last of PACE.full, the enemies fly faster, come closer, fire more often and are more.
  // Each pair: at the first level, and at that one. `fly`: their speed. `shot`: that of their bullets. `gap`: the distance they keep. `rest`: time between attacks. `crowd`: how many.
  const PACING = { full: 15, fly: [.46, 1], shot: [.55, 1], gap: [1.5, .85], rest: [2, .85], crowd: [.42, 1] };
  const paceOf = (what, threat) => { const [a, b] = PACING[what]; return a + (b - a) * Math.min(1, (threat - 1) / (PACING.full - 1)); };
  // How much harder every blow of theirs is than what its own number says. CELL: points of a cell of shield; it grows half as much as their blows do.
  // The bosses follow the clock and the level of the ship. There are two values, one of each, and what counts is the middle of both; when one is much greater than the other, the middle between that and the greater.
  // `life`: that of the level is its cube by this. `blow`: what its hits grow with each level past `calm`, up to `most` times. `apart`: from how many times one is greater the change begins, and where it is complete.
  const RIVAL = { life: 8, calm: 10, blow: .024, most: 3, apart: [2, 4] };
  const BLOW = 1.5, CELL = 26, TRAPPED = .5;
  // hp, r: collision radius, dmg: contact damage, xp: size of the shard it drops. `mind`: how it behaves (game.js).
  // gun: { n: bullets, fan: angle between them, v: speed, wait: seconds, gap: distance it keeps, way: what its shots do instead of going straight (data/shots.js) }.
  // The weak spots of the bosses. `share`: life of each piece. `open`: seconds exposed before it calls its pieces again. `stun`: seconds without firing once they fall.
  // Titan: seconds with its ribs shut and gaping. Goliath: what gets through by the front and by the back. Colossus: seconds between scrap, and what each one mends.
  // Sentinel: seconds between hourglasses, until the sand falls, dazed when it breaks, and what it wins over what it had. Heart: what each artery mends in a second.
  const WEAK = { share: { pillbox: .04, pylon: .04, plate: .035, scrap: .02, tentacle: .04, mirror: .06, hourglass: .045, sphere: .025, artery: .03 }, open: 9, stun: 1.6, shut: 6, gape: 6.5, snap: 1.2, chest: [2, 7, 54, 34], inside: 2, outside: .12, front: .25, back: 1.5, rear: .8, bare: .45, scrap: 10, gain: .035, glass: 11, fall: 8, daze: 4.5, rewind: .03, mend: .0025 };
  const FOES = {
    ...BESTIARY, ...GLASS_FOES, ...MID_FOES,
    // Machines: the station and the belt.
    scout: { hp: 7, r: 8, dmg: 7, speed: 46, xp: 1, mind: 'brood' }, wasp: { hp: 15, r: 9, dmg: 9, speed: 72, xp: 2, mind: 'spurt' }, blade: { hp: 11, r: 11, dmg: 10, speed: 104, xp: 1, mind: 'dart', group: 3 },
    ironclad: { hp: 40, r: 14, dmg: 11, speed: 46, xp: 3, mind: 'gunship', gun: { n: 2, fan: .14, v: 104, wait: 2.5, gap: 170 } }, stalker: { hp: 62, r: 13, dmg: 13, speed: 62, xp: 5, mind: 'gunship', gun: { n: 3, fan: .2, v: 122, wait: 2.3, way: 'zig', gap: 150 } },
    barrier: { hp: 66, r: 14, dmg: 12, speed: 44, xp: 5, mind: 'gunship', guard: true, gun: { n: 1, fan: 0, v: 100, wait: 3.2, way: 'seek', gap: 120 } }, layer: { hp: 46, r: 12, dmg: 10, speed: 36, xp: 4, mind: 'layer', drops: 1, lays: 'seeker' }, bomber: { hp: 82, r: 15, dmg: 13, speed: 40, xp: 6, mind: 'layer', drops: 3, lays: 'seeker' }, seeker: { hp: 6, r: 6, dmg: 12, speed: 98, xp: 0, mind: 'hunter', life: 7 },
    disk: { hp: 26, r: 11, dmg: 11, speed: 58, xp: 2, mind: 'brood' }, mechabug: { hp: 22, r: 10, dmg: 11, speed: 80, xp: 2, mind: 'weave' }, sentry: { hp: 80, r: 14, dmg: 12, speed: 44, xp: 6, mind: 'gunship', guard: true, gun: { n: 1, fan: 0, v: 112, wait: 2.9, way: 'seek', gap: 130 } }, skimmer: { hp: 58, r: 13, dmg: 12, speed: 70, xp: 5, mind: 'pass', gun: { n: 2, fan: .1, v: 132, wait: 2, gap: 180 } }, strike: { hp: 84, r: 14, dmg: 14, speed: 74, xp: 6, mind: 'gunship', gun: { n: 4, fan: .12, v: 130, wait: 2.2, gap: 190 } }, escort: { hp: 16, r: 7, dmg: 10, speed: 104, xp: 1, mind: 'hunter' },

    // Creatures: inside the Star-Eater and in the Veil.
    swarmer: { hp: 8, r: 9, dmg: 8, speed: 48, xp: 1, mind: 'brood', veil: true }, finned: { hp: 17, r: 9, dmg: 10, speed: 76, xp: 2, mind: 'weave', veil: true }, beetle: { hp: 30, r: 11, dmg: 11, speed: 66, xp: 3, mind: 'gunship', veil: true, gun: { n: 2, fan: 0.5, v: 118, wait: 2.6, way: 'wait', gap: 130 } }, parasite: { hp: 10, r: 8, dmg: 9, speed: 108, xp: 1, mind: 'dart', group: 4, veil: true },
    mosquito: { hp: 24, r: 10, dmg: 11, speed: 78, xp: 3, mind: 'flutter', veil: true, gun: { n: 1, fan: 0, v: 135, wait: 2, gap: 140, look: 'veil' } }, carapace: { hp: 86, r: 14, dmg: 14, speed: 40, xp: 6, mind: 'layer', veil: true, drops: 2, lays: 'spore' }, spore: { hp: 8, r: 7, dmg: 13, speed: 92, xp: 0, mind: 'hunter', veil: true, life: 7 },
    spinner2: { hp: 32, r: 12, dmg: 12, speed: 84, xp: 3, mind: 'hunter', veil: true }, reaper: { hp: 62, r: 14, dmg: 15, speed: 54, xp: 5, mind: 'xiphos', veil: true, parts: [-16, 6] }, weaver: { hp: 74, r: 13, dmg: 13, speed: 42, xp: 6, mind: 'gunship', veil: true, gun: { n: 5, fan: .24, v: 84, wait: 3, gap: 160, look: 'veil' } }, carrier: { hp: 92, r: 15, dmg: 14, speed: 40, xp: 5, mind: 'brood', veil: true, splits: 'parasite' }, plasma: { hp: 88, r: 14, dmg: 14, speed: 64, xp: 6, mind: 'gunship', veil: true, gun: { n: 1, fan: 0, v: 138, wait: 2.2, way: 'split', gap: 180, look: 'veil' } },
    brood: { hp: 7, r: 8, dmg: 7, speed: 44, xp: 1, veil: true }, dart: { hp: 9, r: 9, dmg: 9, speed: 92, xp: 1, group: 4 }, fang: { hp: 58, r: 13, dmg: 12, speed: 48, xp: 4, mind: 'gunship', veil: true, gun: { n: 2, fan: .1, v: 122, wait: 2.3, way: 'zig', gap: 170, look: 'veil' } }, hunter: { hp: 30, r: 11, dmg: 12, speed: 78, xp: 3, veil: true }, xiphos: { hp: 50, r: 11, dmg: 14, speed: 48, xp: 4, veil: true }, krill: { hp: 95, r: 15, dmg: 13, speed: 30, xp: 7, veil: true },
    // Things that drift.
    rock: { hp: 14, r: 8, dmg: 8, speed: 30, xp: 1 }, boulder: { hp: 100, r: 20, dmg: 15, speed: 20, xp: 6, mind: 'rock' }, virus: { hp: 20, r: 11, dmg: 9, speed: 34, xp: 1, mind: 'rock', veil: true }, spikeball: { hp: 105, r: 15, dmg: 18, speed: 24, xp: 6, mind: 'rock', veil: true }, crate: { hp: 14, r: 10, dmg: 0, speed: 10, xp: 0, mind: 'rock' },
    // Fixed. `seat`: half their height, to stand on a floor or hang from a ceiling.
    turret: { hp: 40, r: 9, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 8, gun: { n: 1, fan: .22, v: 92, wait: 2.1 } }, flak: { hp: 46, r: 11, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 13, mind: 'turret', gun: { n: 3, fan: .2, v: 96, wait: 2.6 } }, rail: { hp: 90, r: 13, dmg: 10, speed: 0, xp: 7, fixed: true, seat: 13, mind: 'turret', gun: { n: 1, fan: 0, v: 215, wait: 2.6, r: 5 } }, laserturret: { hp: 38, r: 10, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 12, mind: 'turret', gun: { n: 2, fan: .08, v: 118, wait: 2.1 } },
    artillery: { hp: 84, r: 12, dmg: 10, speed: 0, xp: 7, fixed: true, seat: 16, mind: 'turret', gun: { n: 4, fan: .14, v: 118, wait: 2.7, r: 4 } }, pillarlaser: { hp: 80, r: 12, dmg: 12, speed: 0, xp: 7, fixed: true, seat: 23, mind: 'turret', veil: true, gun: { n: 1, fan: 0, v: 230, wait: 1.9, r: 5, look: 'veil' } },
    cannon: { hp: 50, r: 11, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 12, mind: 'turret', veil: true, gun: { n: 3, fan: .16, v: 104, wait: 2.4, look: 'veil' } }, bioturret: { hp: 44, r: 10, dmg: 8, speed: 0, xp: 4, fixed: true, seat: 9, mind: 'turret', veil: true, gun: { n: 5, fan: .3, v: 84, wait: 2.8, look: 'veil' } }, spores: { hp: 80, r: 14, dmg: 8, speed: 0, xp: 8, fixed: true, seat: 14, mind: 'nest', veil: true },
    // The laser cannon of the Slipstream, small, in the regions (rules/cannon.js, LANCER).
    lancer: { hp: 84, r: 11, dmg: 10, speed: 0, xp: 7, fixed: true },
    crystalmine: { hp: 30, r: 10, dmg: 14, speed: 0, xp: 2, fixed: true, mind: 'mine', veil: true, look: 'veil' }, emp: { hp: 22, r: 9, dmg: 12, speed: 0, xp: 2, fixed: true, mind: 'mine' }, spike: { hp: 26, r: 9, dmg: 12, speed: 0, xp: 2, fixed: true, mind: 'mine', veil: true, look: 'veil' }, barrel: { hp: 8, r: 8, dmg: 0, speed: 0, xp: 0, fixed: true, seat: 15, mind: 'still', blast: 52 }, sac: { hp: 8, r: 8, dmg: 0, speed: 0, xp: 0, fixed: true, seat: 14, mind: 'still', veil: true, blast: 52 },
    // Elites: each one carries a chest.
    walker: { name: 'Siege Walker', hp: 420, r: 20, dmg: 16, speed: 42, xp: 25, elite: true, parts: [-22, 14], gun: { n: 5, fan: .2, v: 104, wait: 2.6 }, brings: 'seeker' }, dread: { name: 'Dreadnought', hp: 600, r: 18, dmg: 18, speed: 34, xp: 30, elite: true, parts: [-44, -12, 22, 50], gun: { n: 7, fan: .17, v: 100, wait: 2.6 } },
    gunner: { name: 'Iron Gunship', hp: 660, r: 19, dmg: 18, speed: 34, xp: 30, elite: true, parts: [-44, -12, 22, 48], gun: { n: 6, fan: .13, v: 116, wait: 2.3 }, brings: 'escort' },
    behemoth: { name: 'Behemoth', hp: 640, r: 20, dmg: 20, speed: 42, xp: 30, elite: true, veil: true, parts: [-42, -12, 18, 44], gun: { n: 5, fan: .26, v: 92, wait: 3, look: 'veil' }, brings: 'swarmer' }, brooder: { name: 'Abyssal Broodcarrier', hp: 700, r: 22, dmg: 20, speed: 38, xp: 32, elite: true, veil: true, parts: [-36, -8, 24], gun: { n: 7, fan: .24, v: 88, wait: 3, look: 'veil' }, brings: 'spore' },
    leviathan: { name: 'Void Leviathan', hp: 760, r: 18, dmg: 21, speed: 52, xp: 34, elite: true, veil: true, parts: [-46, -16, 16, 46], gun: { n: 6, fan: .2, v: 110, wait: 2.4, look: 'veil' } }, golem: { name: 'Crystal Titan', hp: 860, r: 24, dmg: 22, speed: 32, xp: 36, elite: true, veil: true, parts: [-24, 0, 24], gun: { n: 9, fan: .18, v: 104, wait: 2.7, look: 'veil' }, brings: 'hunter' },
    frigate: { name: 'Rift Frigate', hp: 680, r: 19, dmg: 20, speed: 38, xp: 30, elite: true, veil: true, parts: [-46, -14, 18, 50], gun: { n: 7, fan: .2, v: 104, wait: 2.6, look: 'veil' } }, cruiser: { name: 'Precursor Harvester', hp: 820, r: 18, dmg: 20, speed: 36, xp: 34, elite: true, veil: true, parts: [-50, -18, 14, 46], gun: { n: 9, fan: .15, v: 112, wait: 2.7, look: 'veil' } },
    // Pieces of the missions and events.
    generator: { hp: 210, r: 19, dmg: 10, speed: 0, xp: 12, fixed: true, mind: 'generator', gun: { n: 10, fan: .628, v: 88, wait: 2.6 } }, cargo: { hp: 95, r: 16, dmg: 0, speed: 74, xp: 4, mind: 'cargo' },
    courier: { hp: 74, r: 11, dmg: 9, speed: 122, xp: 10, mind: 'courier' }, rift: { hp: 190, r: 22, dmg: 12, speed: 0, xp: 14, fixed: true, mind: 'rift', veil: true },
    ace: { name: 'Rival Ace', hp: 620, r: 15, dmg: 14, speed: 150, xp: 25, mind: 'ace', gun: { n: 3, fan: .09, v: 190, wait: 1.5 } },
    // `lone`: nothing holds it, slows it or finishes it off, walls do not stop it, and it follows through the portals.
    keeper: { name: 'The Reaper', lone: true, hp: 1e9, r: 24, dmg: 34, speed: 84, xp: 0, mind: 'keeper', veil: true, parts: [-30, 10] },
    devourer: { name: 'The Devourer', lone: true, hp: 6e5, r: 44, dmg: 26, speed: 74, xp: 400, mind: 'devourer', veil: true, parts: [-140, -90, -40, 20, 80, 140] },
    // What the bosses call to protect themselves (rules/weakness.js). Their life is a share of that of the boss.
    pylon: { hp: 1, r: 17, dmg: 10, speed: 0, xp: 0, fixed: true, part: true, veil: true }, plate: { hp: 1, r: 17, dmg: 12, speed: 0, xp: 0, fixed: true, part: true }, scrap: { hp: 1, r: 13, dmg: 10, speed: 54, xp: 0, fixed: true, part: true }, tentacle: { hp: 1, r: 16, dmg: 15, speed: 0, xp: 0, fixed: true, part: true, veil: true },
    mirror: { hp: 1, r: 34, dmg: 15, speed: 0, xp: 0, fixed: true, part: true, veil: true }, hourglass: { hp: 1, r: 20, dmg: 0, speed: 0, xp: 0, fixed: true, part: true, veil: true }, sphere: { hp: 1, r: 17, dmg: 14, speed: 0, xp: 0, fixed: true, part: true }, artery: { hp: 1, r: 19, dmg: 12, speed: 0, xp: 0, fixed: true, part: true, veil: true },
    // The boss of the Slipstream (data/lane.js): there its life is another.
    harvester: { hp: 9000, at: 0, r: 56, dmg: 20, speed: 0, xp: 0, boss: 'The Harvester', lane: true, parts: [-30, 30, 90, 140], veil: true },
    gorger: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Gorger', lane: true, parts: [-50, 0, 50], veil: true },
    ventricle: { hp: 6400, at: 0, r: 60, dmg: 20, speed: 0, xp: 0, boss: 'Systole', lane: true, parts: [-120, -60, 0], veil: true },
    blockade: { hp: 7600, at: 0, r: 60, dmg: 20, speed: 0, xp: 0, boss: 'Iron Goliath', lane: true, parts: [-120, -60, 0, 60, 120] }, // in the sky city, until it has a boss of its own
    reliquary: { hp: 1700, at: 0, r: 90, dmg: 20, speed: 0, xp: 0, boss: 'The Reliquary', lane: true, parts: [-120, -60, 0, 60, 120] }, // of the crystal desert: only that of its crystal; each face has as much again (data/glass.js)
    mandible: { hp: 8600, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Hive Queen', lane: true, parts: [-50, 0, 50], veil: true },
    shellback: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Lurker', lane: true, parts: [-50, 0, 50], veil: true },
    hydros: { hp: 7400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Leviathan', lane: true, parts: [-50, 0, 50], veil: true },
    crucible: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Crucible', lane: true, parts: [-50, 0, 50] },
    oldshaft: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Old Shaft', lane: true, parts: [-50, 0, 50] },
    oracle: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Oracle', lane: true, parts: [-50, 0, 50] },
    observatory: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Glacier Lance', lane: true, parts: [-50, 0, 50] },
    nightbloom: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Nightbloom', lane: true, parts: [-50, 0, 50] },
    orrery: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Ouroboros', lane: true, parts: [-50, 0, 50] },
    archivist: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Archivist', lane: true, parts: [-50, 0, 50] },
    turbine: { hp: 6400, at: 0, r: 70, dmg: 20, speed: 0, xp: 0, boss: 'The Last Engine', lane: true, parts: [-50, 0, 50] },
    // Machines of the Slipstream, made of the pieces of each place (rules/lane-machines.js).
    aimer: { hp: 60, at: 0, r: 11, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
    buzz: { hp: 60, at: 0, r: 30, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
    piston: { hp: 60, at: 0, r: 28, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
    serpent: { hp: 60, at: 0, r: 19, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
    tooth: { hp: 60, at: 0, r: 16, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
    icicle: { hp: 60, at: 0, r: 16, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
    stalk: { hp: 60, at: 0, r: 16, dmg: 16, speed: 0, xp: 0, fixed: true, lane: true, machine: true },
    // Bosses: all of them large, between 340 and 445 units long (their pictures, in draw/giants.js). `at`: the step of the run their life is meant for; found at another, it changes (routes.js).
    // The bosses in pieces (data/rigs.js). `rig`: their bodies stop every shot. `node`: a place of theirs that can be hit.
    node: { hp: 1, r: 30, dmg: 0, speed: 0, xp: 0, fixed: true, part: true }, pillbox: { hp: 1, r: 17, dmg: 10, speed: 0, xp: 0, fixed: true, part: true }, // a turret of the Mantis
    organ: { hp: 1, r: 48, dmg: 0, speed: 0, xp: 0, fixed: true, lone: true },
    bastion: { hp: 1200, at: 0, r: 90, dmg: 13, speed: 60, xp: 80, boss: 'Bastion IX', rig: true }, quebranta: { hp: 13000, at: 1, r: 80, dmg: 20, speed: 60, xp: 120, boss: 'Quebranta', rig: true }, sistole: { hp: 12000, at: 1, r: 80, dmg: 20, speed: 90, xp: 120, boss: 'Systole', rig: true, veil: true },
    vespera: { hp: 12500, at: 1, r: 80, dmg: 18, speed: 80, xp: 120, boss: 'Vespera', rig: true, veil: true }, boreal: { hp: 11000, at: 1, r: 80, dmg: 20, speed: 70, xp: 120, boss: 'Boreal', rig: true }, caldera: { hp: 13000, at: 1, r: 80, dmg: 20, speed: 110, xp: 120, boss: 'Caldera', rig: true },
    dionea: { hp: 11000, at: 1, r: 80, dmg: 18, speed: 45, xp: 120, boss: 'Dionaea', rig: true }, meridiano: { hp: 11500, at: 1, r: 90, dmg: 20, speed: 45, xp: 120, boss: 'Meridian', rig: true }, vespa: { hp: 12000, at: 1, r: 80, dmg: 20, speed: 90, xp: 120, boss: 'The Wasp Queen', rig: true },
    fosa: { hp: 12000, at: 1, r: 80, dmg: 20, speed: 60, xp: 120, boss: 'The Trench', rig: true }, almirante: { hp: 12000, at: 1, r: 90, dmg: 20, speed: 45, xp: 120, boss: 'The Red Admiral', rig: true },
    kryx: { hp: 1530, at: 0, r: 34, dmg: 13, speed: 40, xp: 80, boss: 'Precursor Mantis', parts: [-120, -70, -20, 30, 80, 120] },
    goliath: { hp: 15300, at: 1, r: 58, dmg: 22, speed: 36, xp: 120, boss: 'Iron Goliath', parts: [-120, -60, 0, 60, 120] },
    colossus: { hp: 14850, at: 1, r: 54, dmg: 22, speed: 36, xp: 120, boss: 'Scrap Colossus', parts: [-120, -60, 0, 60, 120] },
    kraken: { hp: 41400, at: 2, r: 72, dmg: 23, speed: 36, xp: 120, boss: 'Void Kraken', parts: [-110, -60, -10], veil: true },
    titan: { hp: 43200, at: 2, r: 52, dmg: 24, speed: 34, xp: 150, boss: 'Abyssal Rift Titan', parts: [-90, -40, 20, 80, 140], veil: true },
    quartz: { hp: 41400, at: 2, r: 44, dmg: 23, speed: 40, xp: 150, boss: 'Quartz Sovereign', parts: [-130, -80, -30, 30, 80, 130], veil: true },
    sentinel: { hp: 148500, at: 3, r: 54, dmg: 26, speed: 34, xp: 150, boss: 'Temporal Sentinel', parts: [-80, -20, 40, 100], veil: true },
    engine: { hp: 144000, at: 3, r: 88, dmg: 26, speed: 34, xp: 150, boss: 'Celestial Engine', parts: [-50, 10] },
    heart: { hp: 175500, at: 3, r: 84, dmg: 26, speed: 0, xp: 220, boss: 'Heart of the Devourer', parts: [-18, 18], veil: true },
  };

  // The art direction, in numbers: what each region looks like. The reasons are in docs/direccion-arte/DIRECCION.md, and
  // docs/direccion-arte/index.html changes these values over the game itself. One line for each region.
  //   `body` and `light`: the two colours of whatever comes to live there from another place: its matter, and what shines in it.
  //   `dye`: how much of them it takes, from 0 to 1. `foes` and `props`: who takes them (`p11_` and the like never do: they are already from there).
  //   `wall`, `sky`: light of the walls and of the backdrop (1 is as drawn). `paint`: how much colour the walls keep.
  const list = s => s.split(' '), BEASTS = 'swarmer parasite finned beetle mosquito carapace reaper xiphos weaver carrier plasma cannon bioturret spike behemoth leviathan', FLEET = 'blade disk mechabug wasp stalker sentry skimmer strike barrier bomber dart rail artillery laserturret emp barrel walker dread';
  const FLESH$1 = { body: '#b98f6e', light: '#ff8a3c', dye: .8, foes: list(BEASTS + ' brooder'), props: list('glands drip geyser cellviolet cellgold isle isle2 clutch') }, MARBLE = { body: '#cdb996', light: '#ffc04a', dye: .82, wall: .72, foes: list('brood parasite shardling iris geode golem pillarlaser laserturret crystalmine barrel'), props: [] };
  const AMBER = { body: '#a8713c', light: '#ffc02e', dye: .82, wall: .85, foes: list(BEASTS + ' brooder brood hunter'), props: [] }, DATA = { body: '#6a72c4', light: '#4dffc0', dye: .66, wall: .85, foes: list(FLEET), props: list('cube debris') };
  const STYLE = {
    threshold: { body: '#c8bca6', light: '#46e0ff', dye: .7, props: list('cube crateface debris') },
    belt: { body: '#9a7350', light: '#ffc24a', dye: .75, props: list('rubble rockmid rockbig') },
    eater: { ...FLESH$1, wall: .78, paint: .9 },
    storm: { body: '#8a62c4', light: '#d06bff', dye: .72, wall: .85, props: list('gemceil icicles gemfloat glasspillar glasspillar2 bluecube islemid islebig pedestal pedestal2 gemrock arch spikes gemfloor') },
    graveyard: { body: '#96604e', light: '#ff9a4a', dye: .7, props: list('debris cube rubble rockmid') },
    hollow: { body: '#7fb0dc', light: '#6fe6ff', dye: .78, wall: .7, paint: .8, foes: list(BEASTS + ' spinner2 hunter fang'), props: [] },
    forge: { body: '#b07a48', light: '#ff8a2e', dye: .6, foes: list(FLEET), props: list('debris cube') },
    maw: { ...FLESH$1, wall: .82 },
    vault: DATA,
    hour: MARBLE,
    cradle: { ...AMBER, wall: 1 },
    throat: { ...FLESH$1, wall: .82, paint: .9 },
    garden: { body: '#7d9c42', light: '#ff5c9a', dye: .8, wall: .82, paint: .9, foes: list(BEASTS + ' brooder'), props: [] },
    hive: AMBER,
    reef: { body: '#3f98a0', light: '#ffa03c', dye: .8, wall: .85, foes: list(BEASTS + ' spinner2 fang cruiser'), props: [] },
    temple: MARBLE,
    datavault: DATA,
  };
  // The style of each region, by its number, with what is not said.
  const STYLES = STAGES.map(s => ({ id: s.id, body: '#888888', light: '#ffffff', dye: 0, foes: [], props: [], wall: 1, sky: 1, paint: 1, ...STYLE[s.id] }));

  // The Slipstream: a stage of the old school. The screen moves on its own, the arsenal sleeps and the ship starts with a plain gun.
  // Red ships and whole squadrons leave capsules, and each capsule adds the next piece of LADDER. A blow destroys the ship and half of its pieces.
  // Distances in tiles along the way, heights from -1 (ceiling) to 1 (floor). Its map is in rules/lane-map.js and what it does in rules/lane.js.
  const LANE = {
    pace: { fly: .78, shot: .72, boss: .85, wind: .6 }, // how fast everything else goes there: what flies, its shots, the bosses, and what they drag with
    length: 864, scroll: 48, half: 17, stop: 810, // tiles of the way; units a second; half its height; where the screen stops for the boss
    speed: 116, faster: 14, option: { most: 4, share: .5, gap: 15 }, burst: 3, press: .42, // what one press of the button lasts, at least `burst` rounds
    // How much harder everything there is at the start and at the end of the way, over FLIERS; `bulk`: part of it for the ships of the middle; `boss`: the same for the bosses.
    tough: [1.4, 4.2], bulk: .4, boss: 1.6, gives: .6, // and the part of a squadron that has to fall for it to leave its capsule
    // The fire button: each press is a `burst` of rounds, and holding it fills the charged shot of the ship (lane-shots.js), that leaves when it is let go. `least`: how full it has to be.
    // What the ship brings with it: what its upgrades are worth here (rules/lane.js, `worth`). `soft`: the power to which its damage is raised, so that a long
    // run does not sweep the stage; `power`: part of the blow of the ship power that gets through; `bare`: the same when nobody aims it at the open spot of a boss. `cells`: each so many cells of shield, one more hit; `most`: hits, at most.
    // `plate`: what a point of armour takes off a blow, and `least`, what is left of it at best. `hope`: what each enemy charges the ship power.
    aboard: { soft: .4, top: 1.9, power: .8, bare: .6, open: .5, cells: 2, most: 3, plate: .02, least: .6, hope: 1.6, pace: [.75, 1.4], mend: .4 },
    // `force`: what part of it there is with the gun at level 1 and at the last one: the charged shot grows with the gun. `size`: the same, for how large it is.
    wave: { fill: 2.6, least: .3, dmg: [60, 420], force: [.2, 1], size: [.6, 1]},
    // Three ships, each with its whole hull. With the three of them lost, the stream throws the ship out: the run goes on with half its hull and without the prize.
    lives: 3, down: 1.3, safe: 2.6, thrown: .5,
    // Part of the hull that a blow takes: small shots and small ships; the rest of what flies, and machines; rays and bosses. The shield takes one blow, whatever it is, and is back after `mend` seconds.
    hit: { minor: 1 / 4, normal: 1 / 3, strong: 1 / 2 }, pause: 1.2, mend: 120, deeper: .14, // and how much more life its enemies have for each step of the run
    mid: { from: [322, 452], room: [900, 330], keep: [700, 300], slow: .22 }, // where the two of midbosses.js come in, in tiles; how far before and after it the floor and the ceiling are low, and nothing stands; and what is left of the current while one is there
  };
  // The sixteen places it can go through: one for the whole stage, with its own creatures, its own machines and its own boss.
  //   `id`: its name in the code, the same as `art` unless two of them share their pieces: the reef has two, with the Leviathan and with the Lurker, and so do the flesh, with Systole and its heart and with the Gorger, and the desert, with the Reliquary and with the Oracle.
  //   `art`: its modules and pieces (art/stages, lane-masks.js, lane-solid.js, lane-rigs.js). `place`: region whose sky and light it uses.
  //   `tusk`: what comes out of its floor and ceiling. `has`: how many of each thing, over MACHINES. `cast`: who plays each part of SCRIPT there.
  //   `strip`: its floor and its ceiling are one drawing from end to end (strip.js); `flesh`: they are those of the flesh (gullet.js), and with `heart` its last hall has one; `zenith`: they are the buildings of a city (zenith.js), and `trains` cross it; `glass`: there is only sand, with crystals that send back all light (glass.js), `back`: from the night to the day, and `bare`: none before the boss; `far`: in which order its three backdrops come; `swarm`: which bee plays each part of SCRIPT; `bales`: its walls are bales of scrap.
  //   `open`: it begins in the open air, over an avenue (avenue.js), with these things; `has` is then for what is left, under a roof.
  const THEMES = [
    { art: '01', place: 'threshold', name: 'Drowned Docks', text: 'A shipyard that kept growing after its builders died.', boss: 'harvester', tusk: [], strip: true, bales: true, has: { claws: 7, magnets: 5, walls: 2, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: {} },
    { art: '02', place: 'belt', name: 'The Undermine', text: 'Somebody dug here for too long. The digging goes on.', boss: 'oldshaft', tusk: ['colmillo-jefe'], strip: true, has: { icicles: 14, wheels: 9, saws: 4, jets: 4, walls: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { scout: 'crusher', dart: 'auger', blade: 'crusher', redeye: 'sentry', ironclad: 'quarry' } },
    { art: '03', place: 'eater', name: 'The Gullet', text: 'Everything here is alive, and all of it is hungry.', boss: 'ventricle', tusk: [], strip: true, flesh: true, heart: true, has: { teeth: 5, stalks: 14, saws: 0, serpents: 0, jaws: 0, pistons: 0, walls: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'rasp', dart: 'parasite', wasp: 'mosquito', blade: 'bonemaw', redeye: 'iris', disk: 'carapace', ironclad: 'hatchery', barrier: 'bonemaw', flak: 'bioturret', rock: 'spikeball', boulder: 'virus' } },
    { id: '04', art: '14', place: 'storm', name: 'Sea of Glass', text: 'The tide went out and the light stayed.', boss: 'reliquary', tusk: [], strip: true, glass: true, has: { cores: 5, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0, gates: 0 }, cast: { mine: 'crystalmine', scout: 'sunwasp', dart: 'sunwasp', wasp: 'sunlance', blade: 'sunlance', redeye: 'sunwasp', disk: 'warden', ironclad: 'warden', barrier: 'warden', rock: 'spikeball' } },
    { art: '05', place: 'hollow', name: 'Glacier Throat', text: 'It is not the cold that moves the ice.', boss: 'observatory', tusk: ['colmillo-jefe'], strip: true, has: { icicles: 18, wheels: 12, walls: 0, saws: 4, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { mine: 'crystalmine', scout: 'glider', dart: 'shears', wasp: 'finned', blade: 'shears', redeye: 'glider', ironclad: 'iceberg' } },
    { art: '06', place: 'forge', name: 'Solar Forge', text: 'The star is awake. Fly through its flares, or under them.', boss: 'crucible', tusk: ['colmillo-jefe'], strip: true, has: { jets: 14, icicles: 6, stalks: 7, tongues: 6, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { scout: 'saw', dart: 'lancet', blade: 'lancet', redeye: 'kiln', disk: 'kiln', ironclad: 'smelter' } },
    { art: '07', place: 'garden', name: 'The Overgrowth', text: 'Nobody has pruned it in a thousand years.', boss: 'nightbloom', tusk: [], strip: true, has: { snaps: 11, thorns: 9, vines: 5, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'briar', dart: 'beetle', wasp: 'mosquito', blade: 'briar', redeye: 'flytrap', disk: 'flytrap', ironclad: 'orchard', barrier: 'flytrap' } },
    { art: '08', place: 'temple', name: 'The Eclipse Way', text: 'They built it to keep the sun inside.', boss: 'orrery', tusk: ['prop3'], open: { isles: 8, columns: 6, saws: 2, pistons: 1, serpents: 1, presses: 0, walls: 0, jaws: 0, cores: 4 }, has: { columns: 1, saws: 1, presses: 1, pistons: 0, serpents: 0, isles: 0, walls: 0, jaws: 0, cores: 1, gates: 0 }, cast: { scout: 'horus', dart: 'brood', wasp: 'horus', blade: 'fang', redeye: 'umbra', disk: 'umbra', ironclad: 'ziggurat', barrier: 'fang' } },
    { art: '09', place: 'hive', name: 'Amber Combs', text: 'They have heard you. All of them.', boss: 'mandible', tusk: [], strip: true, swarm: { scout: 'exploradora', dart: 'obrera', wasp: 'recolectora', blade: 'guardiana' }, has: { stalks: 16, walls: 3, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'lancet', dart: 'beetle', wasp: 'mosquito', blade: 'sickle', redeye: 'beetle', disk: 'carapace', ironclad: 'horn', barrier: 'sickle', flak: 'bioturret', rock: 'spikeball', boulder: 'virus' } },
    { art: '10', place: 'datavault', name: 'Cold Storage', text: 'Every light here is somebody it has already read.', boss: 'archivist', tusk: ['colmillo-jefe'], strip: true, has: { beams: 6, grips: 6, rods: 6, rams: 5, claps: 4, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { scout: 'checksum', dart: 'vector', wasp: 'vector', blade: 'checksum', redeye: 'vector', ironclad: 'stack' } },
    { art: '11', place: 'reef', name: 'Hydros Prime', text: 'The coral opens as you pass. It is not for you.', boss: 'hydros', tusk: ['espina'], strip: true, sea: true, has: { currents: 9, morays: 8, stars: 7, combs: 5, blocks: 4, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'finned', dart: 'urchin', wasp: 'finned', blade: 'lure', redeye: 'urchin', disk: 'iris', ironclad: 'helix', barrier: 'lure', flak: 'bioturret', rock: 'spikeball', boulder: 'virus' } },
    { id: 'trench', art: '11', place: 'reef', name: 'Abyssal Trench', text: 'There is one light down here, and it is moving.', boss: 'shellback', tusk: ['espina'], strip: true, has: { morays: 8, stars: 7, combs: 5, blocks: 4, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'finned', dart: 'urchin', wasp: 'finned', blade: 'lure', redeye: 'urchin', disk: 'iris', ironclad: 'helix', barrier: 'lure', flak: 'bioturret', rock: 'spikeball', boulder: 'virus' } },
    { art: '12', place: 'graveyard', name: 'Red Wake', text: 'The crew left. The engines did not.', boss: 'turbine', tusk: ['mandibula'], strip: true, has: { arms: 3, orbits: 4, rams: 3, combs: 2, mills: 3, beams: 2, blocks: 3, wrecks: 4, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: { scout: 'mauler', dart: 'hook', blade: 'mauler', redeye: 'sentry', ironclad: 'mutiny' } },
    { id: 'craw', art: '03', place: 'eater', name: 'The Craw', text: 'What the Gullet swallows waits here to be sorted.', boss: 'gorger', tusk: [], strip: true, flesh: true, far: [1, 0, 2], has: { teeth: 5, stalks: 16, saws: 0, serpents: 0, jaws: 0, pistons: 0, walls: 0, presses: 0, isles: 0 }, cast: { mine: 'spike', scout: 'rasp', dart: 'parasite', wasp: 'mosquito', blade: 'bonemaw', redeye: 'iris', disk: 'carapace', ironclad: 'hatchery', barrier: 'bonemaw', flak: 'bioturret', rock: 'spikeball', boulder: 'virus' } },
    // The same desert the other way round, from the night to the day, with the boss that the place had before.
    { id: 'choir', art: '14', place: 'storm', name: 'The Hollow Choir', text: 'The stones remember a song. Do not listen.', boss: 'oracle', tusk: [], strip: true, glass: true, back: true, bare: true, has: { cores: 5, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0, gates: 0 }, cast: { mine: 'crystalmine', scout: 'sunwasp', dart: 'shardling', wasp: 'sunlance', blade: 'fang', redeye: 'umbra', disk: 'warden', ironclad: 'geode', barrier: 'warden', rock: 'spikeball' } },
    { art: '13', place: 'threshold', name: 'The Zenith', text: 'The trains run on time. They will not wait for you.', boss: 'blockade', tusk: [], strip: true, zenith: true, has: { trains: 13, beams: 3, cores: 6, walls: 0, saws: 0, jaws: 0, serpents: 0, pistons: 0, presses: 0, isles: 0 }, cast: {} },
  ];
  for (const t of THEMES) t.id ??= t.art;
  // The other Gullet, at the end of the long throat (throat.js), and much harder. `deep`: how many times more life has all of it (`hold`), how much larger its squadrons are (`more`) and how much faster its ships and its shots go (`haste`); what stands on the way keeps to the pace of the ship, as everywhere.
  // Its tentacles are never at rest. What it leaves when its boss falls: `prize`, `cores` (times those of any other) and `credits`.
  const DEEP = { ...THEMES.find(t => t.id === 'craw'), id: 'deep', far: [2, 2, 0], name: 'The Under-Gullet', text: 'What gets this far is not chewed any more.', has: { ...THEMES.find(t => t.id === 'craw').has, teeth: 8, stalks: 18 }, deep: { hold: 1.8, more: .5, haste: 1.3, prize: ['jewel', 'elite', 'relic'], cores: 3, credits: 200 } };
  // What moves in a stage, unless its place says otherwise. `walls`: blocks that shut the way until they are shot. `isles`: loose ground in the middle.
  // `claws`: hooks that are shot from the floor or the ceiling and drag the ship; `magnets`: they come down and go back (strip.js, lane-claws.js).
  // `presses`: two columns with a saw at each end; they never break, and the way between them moves. `heat`: modules whose edges burn. `stalks`: tentacles that look for the ship (stalks.js). `icicles`: they hang and fall, of ice or of lava rock (icicles.js). `teeth`: mouths, open or closed, of teeth or of roots; `columns`: of energy, from the ground (teeth.js).
  const MACHINES = { saws: 2, pistons: 2, serpents: 1, presses: 1, isles: 4, walls: 2, jaws: 2, cores: 5, gates: 1, beams: 0, tongues: 0, heat: 0, stalks: 0, icicles: 0, teeth: 0, columns: 0, claws: 0, magnets: 0, jets: 0, wheels: 0,
    // Those of mounts.js: arms of the wreck and morays of the reef, saws that go round, stars on their stem, saws and grippers on a rod, rams, mouths and wheels of thorns; blades or spines by threes (`combs`), presses (`mills`, `claps`), walls of blocks, brambles that grow (`vines`) and pieces of hull that float (`wrecks`). `currents`: of the sea (leviathan.js). `trains`: they cross the screen (zenith.js).
    arms: 0, morays: 0, orbits: 0, stars: 0, rods: 0, rams: 0, grips: 0, snaps: 0, thorns: 0, combs: 0, mills: 0, claps: 0, blocks: 0, vines: 0, wrecks: 0, currents: 0, trains: 0 };
  // A module of the author, of floor or of ceiling, is 200 units long. `room`: least height left between the two. Pieces are drawn at `scale` units for each pixel.
  // `step`, `cell`, `size`: those of the temple, a floor and a ceiling 40 % smaller (STRIP.wall): how far one module is from the next, what each point of its mask is, and units for each pixel.
  const MODULE = { wide: 200, room: 165, quiet: 128, scale: .5, step: 120, cell: 3, size: .3 };
  // The cannons that aim (rules/cannon.js): seconds of each part of their cycle. From `lock` on it does not turn any more: the ship can leave its line.
  // `scale`: units for each pixel of the drawing. The author asked for 60 % of what they were. `beam`: how thick its light is drawn, and `r`, how much of it hurts.
  const AIMER = { scale: .12, turn: 2.6, warn: .55, lock: 1.15, fire: 1.5, stop: 1.95, cycle: 3.4, reach: 760, r: 5, beam: 12 };
  // The same ones in the regions, from the second one of a run on: some of the turrets of the map are one of these. They are as small as the other turrets, and break like them. `look`: the drawings of each region (RIGS).
  // `many`: how many in the second region, how many more in each one after it, and the most there are; `apart`: units between one and the next; `room`: free line they need to be worth it, in some direction. `sees`: from where they aim. `rest`: seconds more between two shots. `dmg`: of its beam, and more for each step of the run, as the lasers of the bosses.
  const LANCER = { ...AIMER, scale: .075, reach: 520, sees: 390, r: 4, beam: 8, rest: .8, dmg: [22, 4], many: [5, 1, 8], apart: 300, room: 190,
    look: { threshold: '01', belt: '02', eater: '03', maw: '03', storm: '04', hollow: '05', forge: '06', garden: '07', temple: '08', hive: '09', datavault: '10', reef: '11', graveyard: '12' } };
  const PISTON = { period: 4.4, warn: .9, high: .62, stem: 11 }, SERPENT = { period: 6, warn: 1, parts: 15, long: 250, sway: 62 }, PRESS = { half: 27, gap: 66, swing: 34 };
  // A tongue of fire: it glows, its head goes along the arch and falls on the other side. Over it, under it, or through the middle.
  const TONGUE = { period: 5.6, warn: 1, grow: 1.35, hold: .25, leave: .95, r: 13, span: [170, 260], high: [.52, .74] };
  // Tusks of the floor and of the ceiling, by turns: there is always a way between them, and it moves. A wall is made of blocks of 2 × 2 tiles, that hold `hp`.
  const JAWS = { rows: 3, gap: 118, period: 3.9, high: .6 }, GROWTH = { hp: 26, thick: [2, 3] };
  // Who flies there. `spot`: only its core, this high, can be hurt; the rest stops the shots. Life, how it moves (rules/lane.js) and speed over the screen. `fire`: seconds between its shots.
  const FLIERS = {
    scout: { hp: 9, way: 'sine', v: 150 }, dart: { hp: 9, way: 'loop', v: 210 }, wasp: { hp: 18, way: 'dive', v: 230 }, blade: { hp: 22, way: 'chase', v: 130 }, redeye: { hp: 48, way: 'sine', v: 90, fire: 1.8 },
    disk: { hp: 90, way: 'hold', v: 150, fire: 1.3 }, ironclad: { hp: 130, way: 'hold', v: 110, fire: 1.6, fan: 3, spot: 9 }, rock: { hp: 26, way: 'drift', v: 95 }, boulder: { hp: 130, way: 'drift', v: 62, splits: 'rock' }, barrier: { hp: 120, way: 'chase', v: 60 },
    flak: { hp: 62, way: 'ground', fire: 1.9 }, aimer: { hp: 74, way: 'aimer', still: true }, bubble: { kind: 'buzz', hp: 10, way: 'bubble', still: true }, heart: { kind: 'organ', hp: 1, way: 'heart', still: true, shaped: true }, saw: { kind: 'buzz', hp: 70, way: 'saw', still: true }, piston: { hp: 110, way: 'piston', still: true }, serpent: { hp: 170, way: 'serpent', still: true }, stalk: { hp: 1, way: 'stalk', still: true, shaped: true }, tooth: { hp: 10, way: 'tooth', still: true, shaped: true }, icicle: { hp: 180, way: 'icicle', still: true, shaped: true }, disc: { kind: 'buzz', hp: 44, way: 'disc' },
    // What stands on its foot (mounts.js): only its head can be broken.
    ...Object.fromEntries([['arm', 170, 'buzz'], ['moray', 170, 'serpent'], ['orbit', 70, 'buzz'], ['star', 130, 'buzz'], ['rod', 110, 'buzz'], ['ram', 110, 'buzz'], ['cell', 110, 'buzz'], ['grip', 150, 'buzz'], ['snap', 150, 'serpent'], ['thorn', 130, 'serpent']].map(([id, hp, kind]) => [id, { kind, hp, way: 'rig', still: true, shaped: true }])), spores: { hp: 110, way: 'hatch', fire: 1.1 }, bee: { kind: 'mosquito', hp: 26, way: 'bee', v: 92 }, first: { hp: 2100, way: 'mid', mid: 0 }, second: { hp: 2100, way: 'mid', mid: 1 },
  };
  // What the common ones may do instead of what they always did, as the author asked (rules/lane-ways.js): the same enemy and the same life, another way of flying (`way`) or of firing (`gun`). `part`: how many of them come, over those of the script.
  const ALT = {
    snake: { way: 'snake', v: 140 }, zag: { way: 'zag', v: 175 }, fits: { way: 'fits', v: 122 }, rush: { way: 'rush', v: 460, fire: .5, part: .6 }, flutter: { way: 'flutter', v: 265, fire: 2.2, part: .6 }, ram: { way: 'ram', v: 480, part: .8 }, lay: { way: 'lay', v: 112, fire: .95 },
    triple: { gun: 'triple', fire: 2.5 }, seek: { gun: 'seek', fire: 3 }, zig: { gun: 'zig', fire: 1.7 }, wait: { gun: 'wait', fire: 1 }, split: { gun: 'split', fire: 2.2 }, burst: { gun: 'burst', fire: 2.1 },
  };
  // Who comes each time that the script calls for one of these, by turns; each stage begins at another point of the row, so that no two are the same.
  const MIX = Object.fromEntries(Object.entries({
    scout: 'snake - fits zag snake - fits', dart: '- rush zag - rush', wasp: 'ram flutter - ram', blade: 'snake - ram flutter', redeye: 'zig triple seek -', disk: 'lay wait - burst', ironclad: 'split - seek zig', flak: '- triple - seek burst',
  }).map(([who, row]) => [who, row.split(' ').map(id => { if (id === '-') return who; const name = who + '-' + id; FLIERS[name] = { ...FLIERS[who], fan: undefined, ...ALT[id], as: who }; return name; })]));
  FLIERS.mine = { kind: 'emp', hp: 16, way: 'mine', still: true };
  // [tile where it enters, who, height, how many, more]. `red`: leaves a capsule, wherever it is alone. One squadron of four or more out of two leaves one when all of it falls.
  const W = (at, who, y, n = 1, more = {}) => ({ at, who, y, n, ...more });
  const SCRIPT = [
    W(14, 'scout', -0.45, 5), W(26, 'scout', .45, 5), W(40, 'dart', -0.55, 5), W(52, 'dart', .55, 5), W(64, 'scout', 0, 6), W(76, 'wasp', -0.6, 4), W(84, 'wasp', .6, 4), W(94, 'disk', -0.35), W(98, 'disk', .4, 1, { red: true }), W(110, 'scout', -0.6, 5), W(114, 'scout', .6, 5), W(128, 'dart', 0, 6), W(138, 'blade', .1, 3),
    W(160, 'flak', 1), W(166, 'flak', -1), W(178, 'scout', 0, 5), W(186, 'aimer', 1, 1, { red: true }), W(196, 'flak', -1), W(204, 'redeye', .1, 3), W(214, 'spores', 1), W(220, 'aimer', -1), W(228, 'flak', 1), W(236, 'wasp', 0, 4), W(240, 'spores', -1), W(250, 'flak', 1, 1, { red: true }), W(262, 'aimer', 1), W(267, 'aimer', -1), W(274, 'blade', 0, 4), W(284, 'ironclad', 0),
    W(322, 'first', 0),
    ...Array.from({ length: 19 }, (_, i) => W(342 + i * 5, i % 4 === 3 ? 'boulder' : 'rock', Math.sin(i * 2.4) * .8, i % 4 === 3 ? 1 : 2, i % 7 === 6 ? { red: true } : {})), W(354, 'scout', .5, 5), W(376, 'dart', -0.5, 5), W(404, 'scout', -0.4, 6), W(426, 'wasp', .3, 5),
    W(452, 'second', 0),
    W(500, 'flak', -1), W(516, 'dart', .4, 5), W(530, 'aimer', 1), W(538, 'flak', -1), W(552, 'redeye', 0, 3), W(566, 'aimer', -1, 1, { red: true }), W(578, 'spores', 1), W(590, 'barrier', 0, 2), W(604, 'flak', 1), W(612, 'aimer', -1), W(622, 'blade', -0.2, 4), W(636, 'ironclad', 0, 1, { red: true }), W(650, 'spores', -1), W(660, 'flak', 1), W(672, 'wasp', 0, 5), W(684, 'aimer', 1), W(692, 'aimer', -1), W(706, 'scout', -0.4, 5, { red: true }), W(716, 'dart', .4, 5), W(732, 'disk', -0.5, 1), W(735, 'disk', .5, 1, { red: true }), W(750, 'redeye', 0, 4),
  ];
  // Its bosses. The Harvester: four shutters close the channel that leads to the core: only what goes in between the jaws reaches them.
  // `at`: where the shutters are, from the centre of the boss, towards its mouth. `core`: life. `open`, `shut`: seconds.
  const HARVESTER = { hold: .5, shutter: 560, at: [-176, -148, -120, -92], heart: -58, channel: 19, body: 78, long: 200, open: 5, ram: 420 };
  // The other ten are large ships that fill the hall. They go away through the edge of the screen and come back at another height.
  // Only one point of each can be hurt, and only while it is open. What moves in front of them stops shots.
  // `size`: width and height (its picture, in draw/giants.js). `core`: that point, from the centre; the ship looks to the left. `own`: what only that one does.
  const GUARDIAN = {
    hold: .5, r: 21, open: 4.4, shut: 2.2, sink: .9, heights: [-46, 46, 0],
    gorger: { size: [420, 224], core: [-150, 8], own: 'inhale', tone: 'cyan' }, shellback: { size: [420, 226], core: [-104, 22], own: 'whirl', tone: 'cyan' }, crucible: { size: [410, 157], core: [-178, -4], own: 'flares', tone: 'orange' },
    oldshaft: { size: [400, 212], core: [-128, 0], own: 'rocks', tone: 'gold' }, oracle: { size: [342, 250], core: [-75, 0], own: 'whirl', tone: 'violet' }, observatory: { size: [400, 204], core: [54, 0], own: 'beams', tone: 'cyan' }, nightbloom: { size: [360, 206], core: [-155, 0], own: 'inhale', tone: 'gold' },
    archivist: { size: [380, 231], core: [-122, 0], own: 'beams', tone: 'cyan' }, turbine: { size: [400, 222], core: [-103, -44], own: 'inhale', tone: 'orange' },
    blockade: { size: [400, 200], core: [-68, 13], own: 'beams', tone: 'orange' }, // the fleet of the Goliath, lent until this place has its own
  };
  // The Ouroboros (rules/lane-ring.js), from the middle of its sun, `core`: radii of its ring (`inner`, `mid`, `outer`) and of its sun (`orb`). `gap`: half of its opening, in radians.
  // `open`, `shut`, `warn`: seconds that the gap is open, that it is not, and of its last warning. `turn`: radians a second, for each phase; `start`: how far to one side it opens. `arcs`: where its arcs are, from the gap; `load`: seconds that they take, `thick`: half of each one. `hurt`: how much of each blow it feels.
  const RING = { size: [420, 313], core: [30.6, 0], tone: 'violet', hold: .46, inner: 91, mid: 110, outer: 133, orb: 38, gap: .5, open: [10, 9.2, 8.4], shut: 3, warn: 1.3, turn: [.34, .43, .52], start: .9, arcs: [Math.PI, 1.75, -1.75], load: 1.6, thick: .2, hurt: 1.7 };
  // The Hive Queen (rules/lane-queen.js). `pic`: size of her picture, `k`: its scale, and points in it: her `eyes`, her `combs` and her `gun`.
  // `open`: seconds until her next wave. `bees`: how many, and one more for each phase. `beat`: seconds between blows to the ceiling.
  // `honey`: what it leaves of the speed of the ship and for how long, its gravity, where the six drops fall between the edge and her, when each comes loose, and the radius of each kind.
  // `laser`: seconds until her eyes stop turning (`lock`), until they fire (`load`), that they `burn` and that she waits.
  const QUEEN = {
    hold: .27, size: [420, 202],
    honey: { slow: .3, secs: 2.5, g: 640, lanes: [.21, .02, .42, .64, .82, .97], wait: [.55, 1.08, .72, 1.3, .9, .38], r: [26, 19, 29, 23, 12, 31] }, pic: [1050, 504], k: .4, eyes: [[895, 305], [846, 272]], gun: [1015, 350], combs: [[600, 288], [695, 338], [485, 398], [580, 420], [430, 430], [510, 455], [225, 298], [365, 300]],
    open: 7, bees: 10,
    // Her charge: seconds that the first one takes to leave, that each pass is announced, and that she takes to come back; how fast she flies, and from which side each pass comes (-1, left).
    charge: { wind: .9, warn: 1.25, back: 1.1, v: 2300, from: [-1, 1, -1, 1] },
    // Rubble: what each blow to the ceiling brings down, seconds that its dust announces it, seconds between two while she charges in her last phase, and its size.
    rubble: { n: 3, wait: .7, every: .5, r: [19, 29], g: 620 },
    // Her bees, in the order in which they come out. `v`: speed, `hp`: times the common life, `k`: units for each pixel, `turn`: how fast it changes its way. The guard stops, aims and dashes; the forager leaves a drop of honey when it dies.
    breeds: { obrera: { v: 150, hp: 1, k: .4, turn: 3.4 }, exploradora: { v: 205, hp: .5, k: .36, turn: 4.4 }, recolectora: { v: 120, hp: 1.1, k: .4, turn: 2.8 }, guardiana: { v: 125, hp: 2, k: .42, turn: 2.8, dash: 480, every: 2.6 } },
    beat: 3.2, laser: { lock: 1.15, load: 1.6, burn: .75, rest: 1.1, half: 7, len: 900, wide: .3 },
  };
  // What a wall takes of the whole hull, in any region, and how hard it throws the ship back. In normal the shield has nothing to do with it.
  const WALL = { every: .5, normal: .005, hard: .1, back: 150, side: 95 };

  // The districts of «La vía del eclipse», as the author left them in Avenida.json. Written by scripts/avenue.py.
  const DISTRICTS = [
    { n: 6, level: 1, parts: [3, 4, 0, 12], sizes: [1, 1, 1, 1] },
    { n: 2, level: 0, parts: [1, 7, 2, 11], sizes: [1, 1, 1, 1] },
    { n: 8, level: 2, parts: [9, 5, 3, 14], sizes: [1, 1, 1, 1] },
    { n: 4, level: 1, parts: [2, 6, 1, 13], sizes: [1, 1, 1, 1] },
    { n: 20, level: 0, parts: [8, 2, 3, 11], sizes: [1, 1, 1, 1] },
    { n: 3, level: 2, parts: [3, 5, 2, 12], sizes: [1, 1, 1, 1] },
  ];

  // «La vía del eclipse»: the avenue over the ruined city, up to the gates of the temple where The Ouroboros waits. It has no ceiling, and its amber line is the ground.
  // Measured in the pixels of the viewer of the author, from the upper edge of its screen. `size`: units for each one: the author asked for the street 40 % smaller than there, and the lower edge is what stays in its place. The map is made in rules/avenue.js and drawn in draw/avenue.js.
  const AVENUE = {
    size: .3, door: 1800, // `door`: what the gates take, at the end
    gate: 87, street: 849, rise: [0, 132, 205], // its line at street level, and how much higher each kind of square is
    run: 440, bay: 150, stairs: [318, 318, 493], plaza: 650, // a district: a stretch of street, `n` arches, stairs, as long as they are high, a square and stairs again
    floor: 1020, steps: 412, // the floor of the temple, and the stairs that go down to it
    // The six of the author and another one, with pieces of the same package; each run crosses them in another order.
    districts: [...DISTRICTS, { n: 3, level: 1, parts: [6, 0, 1, 12], sizes: [1, 1, 1, 1] }],
  };
  // What stands in front of the action there: how wide the monuments of the temple are, in units, what is always left free over them, and which of its loose pieces they are.
  const MONUMENT = { wide: [120, 165], free: 172, pieces: [0, 1, 2, 4, 5, 6] };

  // The stretches of the eight side stages that are one drawing, as the author left them: [ceiling, floor, mirrored, mirrored, size, size] and, in the last four that he made, how far each one is from its place (two) and which piece hides its joint with the one before (two; -1: none).
  // `techo` and `suelo`: their pieces, with how far each of its three sizes comes out and, if they are not the same, how wide each one is.
  // `parts`: the size of each picture in the pixels of his viewer and how much of it is empty from its free side on, a byte every 4 pixels, in steps of 2; `thin`: a bit for each of those bytes, where there is nothing behind its edge. Written by scripts/yards.py.
  const STRIPS = {
    '01': {
      rows: [[0, 1, 1, 0, 1, 2], [3, 0, 0, 0, 2, 2], [1, 2, 0, 1, 1, 1], [2, 3, 1, 0, 1, 1], [3, 1, 1, 1, 1, 1], [1, 3, 1, 1, 0, 0], [2, 0, 0, 1, 2, 1], [0, 2, 0, 0, 1, 2], [3, 1, 0, 1, 2, 2], [0, 3, 1, 0, 2, 2], [3, 2, 1, 1, 1, 1], [1, 0, 0, 0, 1, 0]],
      techo: [["prensa", 417, 473, 534], ["quilla", 415, 471, 526], ["carga", 455, 489, 534], ["carril", 325, 361, 401]],
      suelo: [["destructor", 429, 452, 504], ["trituradora", 384, 401, 419], ["propulsor", 398, 442, 496], ["despiece", 410, 455, 503]],
      parts: {
        carga: { w: 1100, h: 550, out: '//b08vDw8PDw7uzq6Obk4eDf39/fNjQyMC4tLCoqKioqKiorKysrKysrKysrKysrKysrKyssLCwsLCwsLCwsLCwsLCwsLCwsLCwsKysrKysrKysrKysrKysrKyoqKioqKissLi4xMzaxr62qqKaklpSUk358fGRgXVpZWFZWRkRCPDo5MC4sKigmJiYlJSUlJSYmJigqLC4wOTo8QkRGSFRVVlh+g4SEhIWHiIisr7CwsbLKzM7Q0tTU1NTU1NXW2NqOjIqKioqKioqKioqKioqKioqKioqKiouLi4uLi4uLi4uLi4uLioqKioqKioqKioqKioqKioqKioyMjpHf39/g4ePl6Ors7vDw8PDw8PL09v8=', thin: 'gAAEAAAAAAAAAAAAAQAAAAAAAABweCAAAAAAAAAAAAQAACA=' },
        carril: { w: 1090, h: 545, out: 'fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fX19fX19fn5+fn5+fn5+fX19fX1+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+', thin: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=' },
        despiece: { w: 1006, h: 503, out: '4eDg4ODf39/e3M7Ozs7Ozs7Ozs64uLe2tLOysrKxsK+vrq6sq6qqqqinpqampqasrKysq6qpqKaioJyZjouJiYmIh4aEf39+fn5+fn5+iIqKioqLioqKioqKioqIhoaGhoaEgXt7e3t7e3t7WlhYVVRUVFRUVlZXWFhYWFhYVlRUVFBQUFBSVFZYWls0NDQ0NDQ0NDQ0NDQ0NDQ0MzIZGRkJCQkJCQoLDA4PEBEVGBocHiAhIiMkJCQkJCQkJCQkJCQlJiYnKCkqLC4xMjIyMjIyMjIyMjIyMzMzMzM0NTY2Nzg4ODg4OTk5Ojs8PkBERERJTVCI4ODg4OD/', thin: 'gAAPgAP8IAAf//wAAf//AAAP/8PAAAAAAAAAAAAAHBA=' },
        destructor: { w: 1008, h: 504, out: '4uLi4uKUkI6Li4qIiIiIdHJxcHBwb29vb29vb29ubGpqampqamppaWlpaWpqampqampsbGtra2phYGBgYGBiYmVmZmZmYF9fX19fYGZmZGRjY2NPT09PT09PT05OR0Y+PDwwMBwcHBwcHi0tLjIyMjIyMjIyKCgoKCgoNjY3OFxqampqamprbGxsbm5wcHB8fH5+gICAgIB2dnZ1dHR0dHR0dXV2dnaAgICBgYOEhYaIiIiJiYqKioqKgYGAgH9/f39/gICAgICLi4uLi4yMjIyMjIyMjY2Njo6Ojo6Ojo6Oj4+PkJCQkJCQkJCQkZGRkpKSkpKSkpLi4uLi', thin: 'hAHAAAAAAAAAABwAAAAAHgAAAAAAAAAAAAAAAH///xA=' },
        muelle: { w: 887, h: 48, out: 'AQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB', thin: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==' },
        poste: { w: 105, h: 365, out: 'UgwKBQICAgICBAQCAgICAgUEAgICAgIGCgxO', thin: 'QAAAQA==' },
        prensa: { w: 1100, h: 550, out: '5uTj4+Pj4+Pj4+Pj4+Pj4uDe3dzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3NrYqaWlpaWlpaWlpaWlpaWo0NPX2dra3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nza2tra2trY1tTS0NDQ0NDQ0NDQ0NDQ0NDQ0MTCwL68vFRSQkA8Ojk4NTIuLi4uLi4uLjAzNjY2NjY0MC4uLi4uLi4uMjY2NjY2My8uLi4uLi4uLzM2NjY2NjMwLi4uLi4uLi4yNjY2NjY0MC4uLi4uLi4uMTQ4OTo8PUFDVMHEyNLU1tfX19fX19fX19fX19fX2Nrc3Nzc3Nzc3Nzc3Nzc3N3e4OLj4+Pj4+Pj4+Pj4+Pj5OU=', thin: 'AAAAAAAAwAIAAAAAAAAAAYAAAAAAAAAAAAAAEAAAAAAAAAA=' },
        propulsor: { w: 993, h: 496, out: '3t3c2nZiVkxGQT49PT09PT4+P0BAQEJCQkREREVGRkdISEhISEhISEhJSkpKSklISEhISEhISEhISElKS0xOUFJUVFRUVFRUVFRSUE9OTk5OTk5OTk5OTk1MSkhISEdGRkZGRkZGRkZGRkZGRkJAPz4+PTo4OCYmJiYmIRcUFBQUFBYWFhcmJjQ0NDQ0NDQ0NDQ1Njc4Ojw+QEBBQkJCQkJCQkJCQkJDREZHSUxQU1RUVFJQTk5NTU1NTU1NTEpKSEdGRkZGRkZGRkdISUpKTE1OTlBRUlJSUlJSUlJSUlJSUlJSUlJSUlJSZG5wcnN01tbY2tzc3d7/', thin: 'iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABHAYA=' },
        quilla: { w: 1100, h: 550, out: '9vLw7+/v7+/v7+7u7evp5+fm5ubm5ubl5OPi39zY1MzGwLy4tLKvrKqopqSjoaCenJqYmJiYlpaWlZSUlJSUlZWVlJCMiYaDgH58enh2dHJwb25sampoZ2VjYV9eXl5eXl1cXFxcXFxcXFxcXF5eXl9fYGBdWlhWVFJQTkxKSUhGRENCQD8+PDw6OTg3NjU0NDIyMTAwLiwqKCYmJiYmJiYkIiIiIiIiIiIiIiIiIiIiIiIiJCYmJiYmJigqKy0vMDIzNDU2ODo7PD5AQpOXnJ+hpKaoqqyvsrW4u72+vsHEx8nJycnKysrKysvMzM3O0NLU2Nrd3+Hi5OTm5ubm5ubm5+fp7O3u7+/v7/Dw8PDw8vY=', thin: 'AAAAAAAD//4AAAAP//gAAAAAAAAAAA////gAAAAAAAAAAAA=' },
        taco: { w: 91, h: 92, out: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=', thin: 'AAAA' },
        trituradora: { w: 1260, h: 420, out: 'uLi4uLi4uLi4uLi4uLi4uLi4uLi4trWwrqupqKioqKioqKioqKiopKKioqKim5uampaNioqKioqKioqMjIyKioqKioqKi4yOenp6enp6enh2dHBubm5raGhoaGhpamtsbGxsbGxtbm5saGZkYmJiYmJiZWhoamtsbWxra2tra2trbG1UVFNTU05OTUpKR0RERERERkZGRkREREREREZGMBAQEA0NDQ0NDQ8PDxAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQCggIBwYGBgQCAQAAAAABAgQICwwODg4ODg8QGRkZGRkZGRkZGSIiIiIiJCUnKj0+QEBAQEBAYV9aWlpaXFxcXGBwcnJ+fn5+foCAgIB/f39/goyRkpKSpqqqq6urq6urq6usrrCztre3t7e3t7e3t7e3', thin: 'AAAAAAAAAAAAAAAAAAAAABAAAAHwP///+AAAAAAHAAIAAAAAAAAAAA==' },
        viga: { w: 1024, h: 54, out: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==', thin: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=' },
      },
    },
    '05': {
      rows: [[0, 2, 0, 0, 0, 2], [1, 0, 1, 0, 1, 2], [3, 1, 0, 1, 1, 0], [2, 3, 1, 0, 2, 1], [1, 1, 0, 1, 1, 1], [0, 0, 1, 1, 2, 1], [2, 2, 0, 1, 1, 2], [3, 0, 1, 0, 2, 0], [0, 3, 0, 1, 1, 2], [2, 1, 0, 0, 2, 1], [3, 2, 0, 1, 0, 2], [1, 0, 1, 1, 2, 1]],
      techo: [["boveda", 431, 472, 512], ["cascada", 422, 460, 514], ["galeria", 431, 470, 512], ["bloque", 411, 449, 495]],
      suelo: [["cornisa", 442, 474, 514], ["serac", 438, 478, 519], ["sondeo", 496, 521, 543], ["fosil", 451, 484, 529]],
      parts: {
        bloque: { w: 1136, h: 568, out: '///////////Y19fX19XRzcnGxcTCwL67tbS0tLS0trq6uri2tK+pqKakop6alpCIgX99e3huaGZjXVZSUE5OTUxMTEpISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISElKTlJUWFpcXi4sKykmIh0cGxsaGhoZGRkZGRkZGRkZGRkYGBcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgcICQnKiwuLjAxMjIyMjU6PUBERkhKS05SVlpeYmRmZ2psb3FydHZ4eXp7fIOKjpSYnJ6irLCztrq+xNDT1dfY2NjX1tTU1NTU1tja//////////8=', thin: '/wAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAA/w' },
        boveda: { w: 1136, h: 568, out: '///////////e3dzZ19XR0dHQ0NDQ0NDQ0M7OzMrIxcLAvr28vLu7u7u7vLy9vr7AwMDBwcHBwMDAwMC/vr69vLy6urm4t7a1tLKysK6trKqopqSioJ2amJSRjoyLiomIhoWCf3x5d3V0cnJwcG9vbm5ubWxsamloZmRhXlxaWFZVVFJRUE9OTExKSUhIRkZERENCQUA/Pj48PDw7Ojo6Ojo6OTk5OTk5Ojo6Ojo6Ozw8PT4+QEBCQkRGR0hKTE1OUFBSUlNUVVZYWVtcXmBiZGVmaGhqamxtbnByc3V4enx/goaMkpicn6Kkpqeoqqqqq6ysrK2urq+wsbO1uLq8wMLGys3Q1NbY2dra2tra29zc3uDg//////////8=', thin: '/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/w' },
        cascada: { w: 1136, h: 568, out: '///////////Y1dLOzMvLy8vLzMzO0NLS0tDNycjIyMjKyMS/uLi4uLi8vr68uri1sq6poZqOgnlvYlZIOCYeHh4eIDNEVGBseYSOmqKnqq6wsbKysrKwr6ypo5aAbWpqampyf46YoKShnJCJiYmJiZaqsLS2trWzr6egoKCgoKu0t7m6vLy+vr6+vry8vLy8u7q5t7SysbCvrqqmoqKcnJyal5eXl5ekqq6wsbGxsbKysrS1tra1tLOzsrKysK6rqqqqqqyusLK0tri6u7y8vLy9vb2+v8DCwsPCwcC8u7q5ubm2tra2trq6saSdnZ2dnaSos7i8vsDBwcLExcXGyszOz87NzMrIyMjIyMnLztLU1NTY//////////8=', thin: '/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/w' },
        cornisa: { w: 1136, h: 568, out: '//////////+qqKioqKioqKioqKioqampqKioqKinp6enp6ioqKipqqqqqquqqqqqqaiop6ampqampqampqampqenqKioqKioqamqqqqqqqqqqqqqqqqpqKioqKioqKioqKioqKmpqampqampqaqqqampqKiop6ampaSkpKSkpKSkpKWmp6ioqKioqKioqKmqqqysrq6vsLCy09LS0dDPzs7Ozs3Nzc3Nzc3MzMvKyMjHxsbGxsbFxMTDwsHAvry6t7a0s7KysbCwr66urq6tra2srKysrKysq6qqqKempKOioaCgn56enp6enp6en56enJuamZiXlpaWlpaWlpaWlpaXmJiYmZqam5ycnZ6enp+goKCh//////////8=', thin: '/wAAAAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAA/w' },
        enlace1: { w: 382, h: 225, out: '/19NSUZFREJBQD49PDs6Ojk4ODg4ODg4NjY0MzEuLCknJSQiICAfHh0cHBwbGhoaGhoZGRgYGBYWFRQSEhAPDQwKCAgGBQQEBAMCAgICAgIDBAQEBgYICAoLDA4RPkT/', thin: 'wAAAAAAAAAAAAAAL' },
        enlace2: { w: 521, h: 138, out: '/zo2MzAtKiclIyIgHx4eHBwbGhoaGhoZGRkZGRkZGRkZGBgYGBcWFhUUExIREA4ODAsKCAgGBgUEBAQDAgICAgICAgIDAwQEBAUGBgYHBwgICAgICAkKCgsMDA4OEBIUFhgaGhwdHh4gICAiIiIjJCQkJSYmJygpKiwuLzAxMjQ2//8=', thin: 'wAAAAAAAAAAAAAAAAAAAAOA=' },
        enlace3: { w: 422, h: 179, out: '//8oHhoYFhUTEhAPDgwKCAgGBgUEBAMCAgICAgICAwQEBAUGBwgICgoMDAwODg4PEBAQERISFBQWGSYmJiYmJiYmJiYnKCgoKSoqKywuLjAyNjw8PDw7Ozs7Ozw8PDw8PT4+QEBCREZN/w==', thin: '4AAAAAAAAAAAAAAAAMA=' },
        fosil: { w: 1136, h: 568, out: '///////////e3tza19TQzs3MzMrKyMjGxcTCvry4tbKvrKmnpqSioaCenJqamZiYmJeWlpWUkpKQjoyKiIWCfnx6eHd2dXRzcnFwb25tbGxramloaGZmZWRiYmBgXlxaWFVTUVBOTkxMTEtKSkpJSUlJSUlJSUlKSkpKSkhIRkVEQkBAPjw7Ojg2NDIwLiwsKikoJyYmJSQkJCQjIyMjIyMkJCMjIyMjIyMjJCQkJCQiIiAgHh4cHBsaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxwcHR4fICIjJCcqLC4wNDk+Q0hMUFRXWVtdYGJkZmhqbHB2en6AgoKEhIaGhoaHh4eHh4eHh4eHiIiIiYqKi4yO//////////8=', thin: '/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/w' },
        galeria: { w: 1136, h: 568, out: '///////////ZmpmZkpCQkJCQjIeCfHZuaGNjY2NgU09LPDMuLi4uLzY9RkxQU1ZYWVlZWWJmaWxtbm5ubnBycnBwcHBxdXh6fH5+fn+AgICAgoSEhISGiImKjJSUlJSSjo2NjYyMjIyMjIyOj5CRkpKSkpKSkpKSkpGRkZGRkZKSkpKSkpKSkpKSko2GgX9+fHp4dG5jYGBeWlRORj4yKiQkJCQkLjY8RFhpbnJ2eHx+eHh4eH2FkpKSkpKSkpKSkpKRkZGRkZGSkpKSkpKSkpGQkI6MjIyMjIyMjIuKhYWFhH98fHx8f358eXh4eHZ0b2xsZ2BaVlFCPj4+Pj5QWWduc3d6fHx8fIGCgoKHi43c4OPl//////////8=', thin: '/3gAAAAAAAAAADP/8H////gAAAAAAAD/3//+DIAAAAAAfw/w' },
        serac: { w: 1136, h: 568, out: '///////////e3NjU0MrEwL26tq6glI2IhIB7dnBqY1pRTkxKSEZEQkA+PDg0LywqKCgmJiQkIiEgHh0cGhgWFBIQDw0MCwoKCAgHBgYFBAQDAgICAgICAgIEByswVFJQUE5OTUxLSklIRkVEQ0JCQEBAPj49PDs6ODg2NjQ0NDIyMjEwMDAvLi4uLS0sLCwsLCwsqKiqq66ytLa4urq8vb7AwMLCxMTGxsfIyMnKysvMzM3Ozs/Q0NHS0tLT1NTU1dbW2Nna29zc3d7e3t7e39/g4ODg4ODg4OHh4uLi4uLi4uLi4uLj4+Tk5OTk5ebm5ufo6Ojo6Ojp6enp6ejo6Ojo6Ojn5+bm5uTk5OPi4uLi4uLi//////////8=', thin: '/wAAAAAAAAAAAAAoAAAAAAAA4AAAAAAAAAAAAAAAAAAAAA/w' },
        sondeo: { w: 1136, h: 568, out: '///////////4+Pf39vb29fT08/Lx8O/u7Ozr6ujm5ODe3Nza2NbQy8fEwLq4t7a2tbS0tLOzsrCsrKqqpqSYlpaUlJKJhG5ubm5uhIWFl5eXmJiYmJiWlZSTkpCOi4iIh4aEgoB+fHt6eHh2dnZ1dHR0dHRzc3JycnJycnJycXFwcHBvbm5sa2poZmRiYmBgX15cW1lYV1dXV1dXV1dWVlZWVVRUU1JQUE5NS0pHRUNBQD4+PDw6Ojo5ODc2NjU0NDIyMC8vLi4sKyknJSQiIB4dHBoaGBgXFhUUExISEBAPDg4NDQ0NDQwLCggGBgQEBAMCAgICAwQGCAgICAoMDxIeREhNU1dfZGxwcnN0eYCHkpab//////////8=', thin: '/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/w' },
      },
    },
    '06': {
      rows: [[0, 0, 0, 0, 1, 2], [1, 1, 0, 0, 1, 0], [2, 2, 0, 0, 2, 2], [3, 4, 1, 0, 2, 0], [4, 3, 1, 0, 1, 2], [1, 4, 1, 1, 0, 1], [0, 2, 1, 1, 2, 1], [2, 0, 0, 1, 1, 1], [1, 2, 0, 0, 2, 2], [4, 1, 0, 0, 2, 2], [3, 4, 0, 0, 0, 2], [0, 3, 0, 0, 0, 2]],
      techo: [["colmillo", 358, 428, 510], ["inyector", 349, 441, 523], ["fallas", 510, 556, 595], ["crisol", 358, 454, 528], ["gruta", 328, 419, 516]],
      suelo: [["horno", 401, 459, 530], ["cuchilla", 352, 442, 491], ["conductos", 387, 461, 527], ["anillo", 412, 472, 531], ["colada", 350, 436, 512]],
      parts: {
        anillo: { w: 1136, h: 568, out: '/////////+rm4drU0NDOzczKycjGxcTDwsLAwL++vby6uLSspKKgnp6cnJqamJiXlpaUlJGOjIiEfnl2dHJxcG5sa2ppaGZlYFpSTEpJSEZFREJCQEA+PDs6OTg2NjQzMjIyMTAwMDAwLy4tKigmIiAeHhwcGhoZGBgXFhYUEhAQDg4NDAwLCgoJCAcGBgYEBAQCAgICAgICBAgMEBMUFBQUFBQVFhgZGhscHB4gIyUoKCoqLCwtLi4uLzAwMDI0ODo+QEJGTFBSUlRUVldYWlpcXV5fYmZpbXB0fYOGh4iJiouMjI6Oj5GUlpibnp+goqKkpaaqrrK0tba3uLq7vL2+wMDAwMDAwMDBwsLCwsPI0OPl5v////////8=', thin: '/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEfw' },
        colada: { w: 1152, h: 576, out: '/////////7Oyr6ujnpyamJeVlJKQjoyLiomIiIeGhoaEhIKBf316eHRva2hnZmRiYGBeXVxbWlpYWFdWVVRTUlBQTk5MS0pKSkpKSUhISEhISElKSkpKSkpKSkpKSklJSEhISEhKSkpNWFhYWFhYWFhYWFhYWFhYWFhYWFhYWltdX2FjZGZpbG5wjo6QkJCQkJGSkpOTk5OTk5OTk5OUlJSUlpianJ2ztLS2tra2uLi4uLq6urq6ury8vLy8vL29vr6+v8DAwsTGyMrMzc7Ozs7Ozs7Oz9DR0tTV1tfY2dra3Nzc3N3e3t7e3t7f3+Dh4uLk5OTl5ubm5ufo6ers7O3u7u/w8PDw8fLy8/T09vb29/f4+Pj4+Pj/////////', thin: '/gAAAAAAAAAAAAAAAAAAAAHAAAAGAAAAAAAAAAAAAAAAAAB/' },
        colmillo: { w: 1152, h: 576, out: '/////////////////v79/Pz8+vr49/b08e/u7ezs7Ovq5uTj4uLi4eHg4ODg4ODi4uTk5ebm5eTi4Nza2NjX1tbW1NTSz8rIxsTCwMC+vryopqSgnJeIgoKCgoKKkZqgqrC1uLq8wsTGxsbFxMHAvr6+vbi2tLKwq6OgnpyamJaSjHIwHxUODAwMDA0YICYsMDU4PEBESExOUlRYWlxeYGJkZmdpbG90eX6BhIiLjpKWmpyeoKKkpKamqKipqqqsrK2tra2trq6wsbO2uby+wMLExcbIyMrKy8zMzMzMzc7P0NDQ0NDQ0NDQ0NDR0tbZ2tvc3uTo6urs7Ozs7O3u7/Dy9PT19vb29vX09PT09PT19vf5+vz8/f7/////////', thin: '//AAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAB/' },
        conductos: { w: 1094, h: 547, out: '/////////+bm5OTi4uHg3tza2dfW1dTU0tLR0NDOzs7Ozs7Ozs/Q0NDQz87Ozs7Ozs7Ozs/P0NDQ0dLT1NbW2NjZ2djY2NjY2NjY2Nra29ra2NfW1dTT0tLS0tHQ0M/OzczKyMbExMPDwsLCv7y6ubi4t7a2tbS0s7KysLCvrq2srKuqqqqpqaioqKioqKmqq6ysrKqoqKampaSkop+amJWSkJCPjo6MjIuKiomIiIeGhoZ5eHd2dXJybmpmZGNiYWBfXl1cW1pYWFZUUk5IREE/PDo3NDIwMC4uLCooJSMiIiEgICAfHh4eHh4gIhYQDgwKCAYGBgYGBgYICgwOEjM0NDMzMzM0NjhB/////////w==', thin: '/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAP8A=' },
        crisol: { w: 1160, h: 580, out: '///////////////+/Pr4+Pb19PHu7Ozr6tTU0tLS0tLS0dDOzMi6uLCwsLCwtbl+e3p5eHhsalpTTkpIRkQ9PDo4NjQzMjEwMC8uLi4tLS0sLCwsLCwtLS4uLi4vMDAyMjQ1Njg6PD9ERkhKTlFVWlxdX2BiYmJiYmJisrKysrGwrqyooJ0sHhUODg4ODhQcIicsMDQ5PD9BQ0VJTFBSVFRXXGBkaGtucHJ0dXZ3eHl6ent+gYSIiouNjo+QkZKWmZygo6aoqqutrrCwsbKysrKxsK6urq6ytLa4ury+v8DAwcPGyMrLzMzNzczMysnGsLCwsLG0tri8v8TJzM7Q0tba5Ofo6urs7/Lz9fj6/P7///////////////////////8=', thin: '/+AAAAAB8AAAAAAAAAAP4AIAAAAAAAAAAAAAAAAAAAAAAP//wA==' },
        cuchilla: { w: 995, h: 498, out: '////////////3t7e3t7e3t7e3+Dg4ODh4uLi4uLi4uLi4uLi4+Pk5OTk5OTk4uLi4eDg4N/f3t7e3t7e3t7d3d3d3d3d3d3c3Nzc3Nza2trY2NbV1NLR0M7Ozs7Ozs7Ozs7Ozs7NzMzMzMvKysrJyMjHxsbEw8LBwL68urazsrKysbGwsLCvrq2sqqimop+bmJaUlJKQkI6NjIuKioiIh4eHh4eVlJSUk5KSkJCOjYyKhoJkYF5cWldUUlBOS0lGREJAPTo4NjQyMC4sKigmJSQiIB4dHBoaGBcWFRQTEhEQEA4ODQwMDAwM3t7e3t7f////////////', thin: '/4AAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAA//A/4A=' },
        fallas: { w: 1190, h: 595, out: '/////////////////////////////////////////////////v7+/v7+/v7+/v388O7s7Ovq6ejn5ubm5ubl5OPb2trY2NjX1tbV1NTU1NTU1NTU1NTV1tbW1tfY2NjY2tzd3dzc29ra2tnY2NjX1tbV1NTU1NTU1tbX2NjZ2trb3Nzd3t7e3+Dh4uTm6Orr7O72+Pr8/P7+/v///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////w==', thin: '//////AAAAAAAAAAAAAAAAAAAD///////////////////////8A=' },
        gruta: { w: 1150, h: 575, out: '/////////5WSj46Mi4mHhoaGhoaGhoaIiYqLjI6OkJCTl5ueoKKkpqiqlH98enp6enp6enx8fH6AhIaIioyOj5CSlJianJ6eoKCioqarsLS4vMDCxMbHyczO0NDR0dLS0tLU1dbX2NjY2dra2tra29zc3Nzc29rZ2NbWEQwGBgYGBggICgoMDA0ODxAREhIUFBYZGx4gISIkJCYmJygoKSorLC4wMjY6PUBCRUdJSkxOUFFSVFVWWFhaWltcXF5eYGFiY2RlaWxvcnR2eHp7fX6AhpCXnaKkp6qsrrK0tre4uru8vb6+wMDAwcHCwsLCwsLCw8XGyMvO0NLU1tja29zd3t7g4+bq7O7v8PDw8fHx8fHy8vL09vj/////////', thin: '/gAAAAAgAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAD/' },
        horno: { w: 1140, h: 570, out: '/////7yvq6imoqCcmpeUkpCQj46NjH17eXd0cnBuamdlZGJhYF5cW1lXVVRSUElCQD48Ojg2NDQyMTAuLSwrKikpKSkpKCgoJiUjIiIgHhwaGBYUEhAPDg4NDAwLCgoJCAgHBgYFBAQDAgICAgICBA4VFBQUFBQWGRweHyIkJCUmJiYmKCoqLS4xMjQ1Njg6PD5AREZMTk9QUVJUVVZYWFlaWlxdYGRmaGpudXp8fX5/gYWKjpGUlJSUlJSUlJSUlJSUk5OTk5SUlJaWmJqanJ6fo6yurq+wsLCytLW2tra2tra0tLKysrKysrS2tra2tra2tra3uLi4urq7wMbN1NTU1NbX2NjY2dra2tra2tra2tra2tze3+D/////', thin: '+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4' },
        inyector: { w: 1152, h: 576, out: '//////////39/fz69vPw8O/u7u7t7Orp6Ofm5uXk4t/c2NXSz8zMzMvKysrIyMbFw8C+u7q6ubi4t7a1tLKwrquoo5+enJuamJiWlJCNioeGhoWEhIOCgoATEhAODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODhASE4qKi4yMjY6OkJCRkpKTlpibnqKkp6mrrK+ys7S2t7i5urq6urq8vsDCxMbIycrKysvMzMzO0tbZ3N/i5OXm5ufn5+jq7O7w8vT19/r7/Pz8/P3/////////', thin: '/gAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAHgAAAAAAAAAAAAB/' },
      },
    },
    '07': {
      rows: [[2, 0, 0, 0, 1, 2], [1, 4, 0, 0, 2, 1], [0, 1, 0, 0, 1, 2], [3, 2, 1, 1, 1, 1], [4, 3, 1, 0, 2, 2], [5, 1, 1, 1, 0, 1], [0, 4, 1, 1, 2, 2], [1, 2, 1, 0, 0, 2], [3, 4, 0, 0, 2, 0], [2, 3, 0, 1, 2, 1], [4, 5, 0, 0, 1, 2], [5, 0, 1, 1, 0, 1]],
      techo: [["espolon", 339, 428, 490, 992, 1096, 1166], ["galeria", 368, 431, 496, 896, 1000, 1094], ["arcada", 465, 535, 620, 1084, 1160, 1248], ["orquidea", 351, 422, 481, 760, 884, 974], ["cisterna", 365, 429, 489, 814, 969, 1084], ["sifones", 358, 434, 485, 900, 1016, 1114]],
      suelo: [["biodomo", 369, 429, 490, 864, 977, 1080], ["helecho", 316, 407, 470, 960, 1080, 1130], ["reloj", 364, 436, 490, 858, 984, 1090], ["estacion", 382, 456, 497, 880, 985, 1064], ["estanque", 396, 475, 551, 1030, 1100, 1200], ["torre", 382, 444, 493, 899, 1004, 1096]],
      parts: {
        arcada: { w: 1160, h: 580, out: '///////y8O/u7ezs6urq6urr6+zs7Orq6Ofm5ubm5+fm5eLe3t7e3t7f4ODh4eHg397e3t7c29rZ2NbW1tXU1NPT09PT09PT1NTU09PS0tLS09PU1NXW1dTU09LS0tLS0tLS0tLS0tPU1NTW1tjY2tzd3t7g4OHg3tza2NfW1tbW1tXUzMzLy8vLy8vLy8vMzMzMzMzNzc7Oz9DQ0dLS1NXW19ja2tra2trZ2NjY2NjY2NjY2dra2tra3+Di4uDg4ODg4ODg4ODg397e3NrY1tXU1NTU09PT09PU1NTU1NTU1dbW19ja29zd3uDi5OXk5OPi4ODe3t7e3t7e3t7d3dzc3Nzc3Nzd5OLi4uLk5ufo6Ojo6Onq6urq7u/y//////8=', thin: '/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwA==' },
        biodomo: { w: 977, h: 488, out: '///////MysjIxsTAv725pKSkpKOioJCGgHp0cGxoZGBcWVZSUExKSEVCQD48Ojg3NTQyMC8uLCsqKCgmJiQkIyIhICAfHh4eHRwUEBAQEBAQEBIRERERERQSEhIGBgYGBggICQocFBQUFAoHBgMDAwMDAwMDAwMCAgICBAQEBAICAgIEBQYGBgYGBgYGBgYCAgICAgICAgICAgICAgICAgICAgYHCAgLDA0NDQ4ODg8PERESEhMYGBgZGh8gIiIiIiMkJCUmKDEyMjIyNjo6Ozw8PDw8PERGRkZGRkZGRkhMTExMTE5WVldYWFhaYWL///////8=', thin: '/AFAAAAAAAAAAAAAAB/AHBgAAAAAAAAAAAAAD///+A==' },
        cisterna: { w: 969, h: 484, out: '/////////5FiYWFfXFxZWVRUU1JQT01LSEZGRUVFRUVIdnd8fn9WUExGRkJAOzs7OTc0MCkoKCQiIiIhICAeHBoYGBgYJBwbGxoaGBcWEA8ODAwMDAwODxAVFhgZGhsbGxsbGxwdHh4eHiIjJCQkJigoLDQ4Oz4+PkJCQkZGSkxPYmKOjoqKioqKjp2YmJiYmJqbnp6epKSmp6enqKioqKioqKempqampaWko6KioqKiurq8vLy8vL2+vr6+vr6+rq2tra2tuLi5u7u7vLzAwMDAv76+vr6+vb29vb3AwtfS0tLS0tPa3uHk////////////', thin: '/4AAP7oAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAD/4A==' },
        espolon: { w: 1096, h: 548, out: '////////////////////////goKCgnVraGBbWFZUVFJQTkxIRkM+Ojg2NDMyMS4sKigmJCIhIB4dHBoZGBcWFRQUExISERAQEBAQEICAgoKDhISEhISEhIaHioyQk5aYmpucnqCgoqKjo6OjpaiqrK6wsrS1tri4urq8vL2+vr6+vr6+vr7AwsTExMXFxsbFxMTExMTExcbHyMjIx8fGxsXExMLCwMC/vr6+vr6+vr6+vr6/wMDCwsPExsjJy87P0NLT1NbX2Nna2NjW1tXU1NTU2NjY2NjY2tjY2NfW1tbW1tfY2Nna2tra7Ozu6Ojo5t7e3t7e3snJyMjIyMjI0tLS0tLOzs7Ozs7O/////////w==', thin: '///8AAAAAAB/8AAAAAAAAAAAAAAAAAAAAAAAAfg/AAHwf8A=' },
        estacion: { w: 985, h: 492, out: '/+rq6ujm5ubm5ubm5uTk4uLiISAeFhYWDg0KCgoKCgwODhASEhQWFxgYGBcWFhYWFhYWFxgZGhocHh8eGQoKCgoKDQ0NDhAODg4ODQoIBAQEBAQEBAYKCQgICAgGBgUFBQUFBQYGEBISEhISEhISGBwhIiIiIiIgICAgICAgICEkJiYmJiYmKCoqKioqKigoKCgoKiwuLi8wMDI0NTY4OTo6Ojo7PDs7Ozs7Ozw8Pj5AQEJEREVFRUVGSkxNTk5QUlZYWlxgbGxsbG6AgICAgYOJjJ+fn5+foKChoqSmp6u/wsbKysrKyszMzM7Q1tni4+bn6f///w==', thin: '//A7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2YAAAAfg==' },
        estanque: { w: 1100, h: 550, out: '///////k4N/cwsLCvby6urq4uLi3oqCfn5+flJSUlJSWnZ2dnZ2cnJyampiXlpaWlZWUlJOSkpKSk5SWjIqJiIiIiIiIkJCWlpaelJSTk5OTk5OUlK+qqqqqqqytrq6vsLKys7S0tLa3uLq8vL6+wMLCxMTFxcXGxsjIyMrKysrLy8zMzM7P0NDR0tLT1NXV1dbW1tfX2NjY2NfW1tbU1NTS0tHQz8/OzszMy8rKyMjGxsbGxcTEwsDAwMDAwL++vby8uri4t7e3tra1tLKysrCwr66urq6rq6uqqqqqqqysrK6urq6usLCwsrKys7S0tLS3uLm8vLu6urq6v8DAw8PDw8rKysrS1NTW19jl//////8=', thin: '/AAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+A=' },
        galeria: { w: 1000, h: 500, out: '///////m5eDg2tjY2NjY2NbW1tbW1tbW1t7e4OLi3tza2dbUu7m5ubm5tLSqpKOim5ubm5ubm56jo6OgoKCgoJ6dnZqampmYlpWSjYyMjIyMkpSUk5OTk5KRkZGRkZGRkJCQkI+Ojo6OjY2MjIqKioqKiYiHhYSEhISDg4ODhIWFhoSCgoKCgoZubW1sa2diXVdSTktIRUJAPTo4NjMxLiwoJiIcEhISEhISHCElKCotMDI0Njk7PkBCRUhLTlJWWmBiZmpsaWlpaWnCwsPDw8PD0NDQ2tra2trY1tbW1tbV1dXV2NjY2NjY1tbW1tba4OHh4eT//////w==', thin: '/AAAAAAAAAAAAAHw/AAAD8BAAAAAAAAAAOAAAAAAD8A=' },
        helecho: { w: 1080, h: 540, out: '/////+Dd29ra2tra2tra2tTU1NTS0tHQzczMzMzMzMzLysrKyMjIyMjIyMfGxsbFxMTEwsLAwMDAwL++vr29vby8vLu6uLi2tra2tra2tLS0tLSysrKxsLCvrq6trKyqqqqqqaimpaWjo6KioqGgn5+enpycnJqampqaSDw8PDw8PDw8MTExMTEyMjQqKh8eHh4eHh4eERERERESEhISEhITFBYXDQ0NDQ0OEBASEggICAgICgoMEBIHBwcHBwcMDzgODg4ODhYQEBAQFBwcHBxOHhkWFBIREA4ODg0MDAwMDAwNDg4PEBITFRcbIEtNUFNYYGRmamxwdnyWmJ+kpqaqrK62vb29vb3/////', thin: '8AAAAAAAAAAAAAAAAAAAFmMcCAYBgMHD/4m4AOAEAAAAPA==' },
        orquidea: { w: 884, h: 442, out: '/////////////////////////////////////////////////////////////////6qqqqqqsrKys7SAfHx8fHx9gJ6KiIiIiIi1oJ2cmpqampqkpKSmoaGhoaGWlpaWlqamqqqqqqqqYmBgYGBgW1taWllYVlRTUlJSUlJSU1JSUkREREREREIuKSgmJCIeHBoYFhUUFBQUFhoeICIiIyQkJicoNDY4ODo9QEVKR0RCQUBAPj48Ozg1KCgoKCgqLC4wNH96enp6enp6enp6goGAgICAgP////////8=', thin: '/////////x59wAAAAH//gAAAAAAAAAAAcAAf+A==' },
        raices: { w: 1048, h: 103, out: 'BAQEBAQEBAQEBAMDAgICAgICAwMEBAQEBAQEBAMDAwICAgICAgMDBAQEBAQEBAMDAwMDAwMEBAQEBQUFBQQEBAQEBAQEBAQEAwICAgIBAQEBAQEBAQECAgICAgICAgMDAwQEBAQEBAQEBAQEBAQEAwMDAwMDAwQEBAQEBAQEBAQEBAQEBAQEBAQEAwMDAwMDAwMCAgICAgICAgMEBAQEBAQEBAQEBAUFBgYGBgYGBQQEBAQDAwMDAwMDBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBQUFBAQEAwMDAwMDBAQEBAUGBgUEBAQEAwMDAwMDAwQEBAQDAwMDAwQEBAQEBAQEBA==', thin: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' },
        reloj: { w: 984, h: 492, out: '///////X09LS0tLS0tLQzsrKyMjExMTAwMC+vLy8vExJSUhGQTY0MTAuLiwqJyQiIB4cFhQUEhIREBAQEBAPDg4ODAwMBgYGBgYGBgYGBgUFBQUFBQUFBQYHCQoKCgoKCgoKDAwMDQ6OkJCQkI+OjIuJOjo6Ojo8Pj4+Ojo6Ojo6OzxAVFhZWZianqKlp6iqqqqqqqqqq6ysrrCxs7W2uLi4uLq7vL/AwsPExsbGxsLCwsLCycjIyMjIyMjIyMjJycnMzMzMzs7Ozs7Ozs7Nzc3Nzc7OztDQ0NDQ0dLS0tLU1NbW1tbW1tbW19jY2NjZ2v//////', thin: '/AAAAMAAAAAAAABh/gAfwAsAAAAAAAAAAAAAAAAA/A==' },
        sifones: { w: 1016, h: 508, out: '///////w7uzq5+fn5uTg0tLS0tLY1tLS0tLSOjU0NDQ0NDImJCIgHh4eHh4gIiIgHh4dGBgYFxQUEw8NDQ0NDQ4PEBEREhISEhYaHCAiIyQkJCQkJigsMDIzMzpGTFJUWFxfX2NqeX6ChYWFioqKmJqamnd3d3ekpqanp6eqra+wsrKysrK0tLS0tLSzs7KysrKytLS0tLOysrCwrqynlJSUlBMTExMTFBgcHiAiIyMjIyUqLCwsMzY4PDxASkxaXmRmZmZ4fICAiI6OpKisrLm5ubm7wsTJysrU1NTU3NbW1tbW2djX19fX193e3uDg3Nzc3Nzi5urs//////8=', thin: '/AAAGAAAAAAAAAAAAAAeAAAAAAEYAAAAAAAAAAAAAPw=' },
        torre: { w: 1004, h: 502, out: '///////f3t7c2NjX1tXS0tLR0NDOzs7OysrIyMjGxMTDwsLCwcDAv762tra2try8vLu7u7u7urq6ubm4uLe3tra2tbS0srKxsbCurq2sq2FeXFpZVlZWVlZUVFRUVFRUVFRUVFRUVFZWWVlaWlpcXV6OjYyMi4qJiYiIiIiGhoaEhISEhISDLi0qKCQiIiIiIiAgEBAQEBAQERIKBgYGBgYICQsNDAoJCAYEBAQEBAYICgwMCwoKCgoKExISEhISEjIyMjAwLy4uLi0tLS0trrCwsrKysrTGyMjLzMzMzNDQ0tbY2dna3Nzc3t7e3Nzb29vb29ze//////8=', thin: '/AAAAeD/w//wP8MAAe/4P/+AAAAAAAAfgf4AAAAAB+A=' },
      },
    },
    '09': {
      rows: [[0, 1, 1, 0, 2, 2], [1, 2, 0, 0, 1, 1], [2, 0, 0, 1, 1, 1], [0, 2, 0, 0, 1, 0], [1, 1, 1, 1, 2, 0], [2, 1, 1, 0, 0, 2], [0, 0, 1, 0, 1, 1], [1, 2, 0, 1, 1, 1], [2, 2, 0, 0, 2, 2], [1, 0, 1, 1, 2, 0], [0, 1, 0, 0, 0, 2], [2, 0, 1, 0, 2, 1]],
      techo: [["reserva", 416, 499, 568], ["celdas", 355, 448, 537], ["incubadora", 405, 464, 519]],
      suelo: [["aguijones", 365, 437, 523], ["cascada", 356, 453, 543], ["balsa", 390, 485, 563]],
      parts: {
        aguijones: { w: 1152, h: 576, out: '//////////b29PLw7+zr6Obk4d7bi4R/enZybmxoZGFeW1hUUk9MSkdEQkA9Ojg2NDIwLiwqKSgmJCIhIB4dHBoZGBcWFBQSEhAQDw4NDAwLCgoJCAgHBgYGBgUEBAQEBAQEBARUVlhaXGBkaXZ4eXt8fn6AgIKCgoSEhISEhISEg4KCgoCAfn58e3p5eHZ1dHJycG9ubWxrampoaGhmZmZlZGRkZGNjYmJiYmK7vL7AxsrLysrJyMfGxMPCwL68u7q4trW0srGwrq2sq6qpqKimpqampqbj5OTl5OPi4N7c2tnX1dTS0M7NzMrJyMfGxcTExMTExPj4+vr7+/v6+vj39vTy8O7s6uno5+fn5+f6/P3+/v//////////////', thin: '/gAGAAAAAAAAAf//+AAAAAAAAAAf+AAAAAB+AAAAfgAAAQf/' },
        balsa: { w: 1152, h: 576, out: '/////////9zc29ra2tra2trb2tjV0s7Kw7+8uba0srCurKuqqKalpKKhoJ6enJyampiYmJaWlpWVlJSUlJSUlJSUrq6traysq6qqqKimpqSjoqCenJqYeHZ0cnFwbm5sbGtqamloaGhnZmZmZWRkZGRjYmJhYGBgXl5dXFxaWllYVlZUU1JQT05MSkpIRkZEQ0JBQD8+Pjw8Ozo6OTg4ODc2NjY1NTQ0NDQ0NDQ0NGJkZGZmaGhpamprbGxsbGxsbGxsbGxsbGxtbm5vcHJzdXh6foKGiY2SlZianJ6goaKkpKamp6iour7Aw8XHyMrLzMzNzs7OzczMzMzMzc3Ozs/Q0dLT1dbY297g4eLi4uLi4uLi4uLj5OT/////////', thin: '/gAAAAAAAD/AAAHgAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAB/' },
        cascada: { w: 1152, h: 576, out: '//////////z6+fj29PLu7Ojm4+He3Nva2NfW1NTT0tLR0NDQz87MysjGxMG+u7i1s7GvrqyqqainpqakpJaQjYqHhYSEhISVmZmYlpSSkI6NjIqKiYiIh4aFhGhnZmVkZGNiYmFgYGBgYF9eXl5eXl5dXFxbWllYVlVTUVBOTEpKSEdGRUREQkJCQUBAQEBAQEBAPz4+PTw7Ojg2NTQyMC8uLCsqKSgmJiQkIiIgIB8eHRwbGhoYGBYWFBQTEhIQEA8ODg0MDAsKCgkICAgHBgYGBQUEBAQEAwMDAgICAgICAgICA6OkpqeqrrG0tri6u7y+vr/AwMC+u7KysrK0ttLS1NTW2Nrc3+Hi5OTl5ebm5ufo6Ojo6er/////////', thin: '/gAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAD///gAAAMAAAB/' },
        celdas: { w: 1160, h: 580, out: '////////////////////////+fn5+fn////////////////////j4+Ph4N7d3NrY1tTRzsnExMTExNDU1tfY///////Y19bU0tLS0tLruLa2tra2tra1tLKxr62qqKShnpqYlZKQjo6Ojo6WmpyeoKKjpKSmpqampqampqWkpKKioKCenJuZl5WTkI6MioiGhIKBgYGBgY6SlJaYmpqbm5sgICAgIiQmKCosLjAzNjg6PUBCRkhMTlJUWFteYmVobG9ydnh8f4KEiIqNkJKUl5mbnZ6goqSkpqioX19fX19gYmRmZ2lrbW9xdHZ4en2AgoWIjI6SlpqeoqessLS2uLq8vr/AwsTGyMvO0vT29vj5+vz9/v////////////////8=', thin: '///B//88AH//+//w+B//8AAAAAB8AAAAAAAAHwAAAAAAcAf/wA==' },
        incubadora: { w: 1190, h: 595, out: '/////////97e3NrX1tbW1tbY2NjY2NbW1NPRzszIwry5trSzsrCwr66urq6urq2sq6qopaCenp6eoKCioqKioqKhoKCenJqYk4+KiIWCgX9+fHt6eXh0dHR0dHJycHBubm1sbGxrampoaGhoaGhoZ2ZmZGRiYmBfXl1cW1paWVhYWFhYWFhYWFhYWFdWVFNQT09PT1BWV1haXF1eYGJjZGZoaGpqa2xsbGxsbGxsbGpqZ2dnZ2lsbG1ubm9wcnN0dnh6fH1+gICBgoKCgoKCgoKIioyQlJieoqSmqKqrrK6wsLGxsrGwsK2rq6urrLK1tri4uru9v8LGyMrMzc7Q0NHS0tPT1NPT0tHOzs7OztDS09TV1tbW19jY2drb3N7e4ODh/////////w==', thin: '/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8A=' },
        reserva: { w: 1152, h: 576, out: '/////////////fz6+Pb29PPz88jIyMjJz9TU0LKtqqakoqCenJqYlpSSkIyIgnt4c3BtbGpqaWhoaGdmZmRiYF5aVlJQUFBQUFBSUlJSUFBOTEpIRkRBPTQyMjIyMjQ4PD5AQkNERkZISEhKSkpKS0xMTE1OTk9QUVJUVVZYWl1gY2Zoa21ucHJzdHZ2eHR0dHR0dnl9gISIjJKXnKKnrLK2uLu8vr68u7i0sKurq6ussri8v8LExsfIysvO2N7i5ejq7O7u8PDw8PDv6ubg3drY1NHMxsbGxsbK0dba3uTo7e7v8PHy8vLy8vLz9PT09vb29vX08vDu7Onm5OTk5OTq7vDy8/X4+vz+////////////////////////////', thin: '/4AcSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///' },
      },
    },
    '10': {
      rows: [[0, 2, 0, 0, 1, 1, -168, -159, 1, 0], [3, 6, 0, 0, 1, 2, -95, 34, 2, 5], [1, 5, 1, 0, 2, 0, 135, -124, 5, 1], [4, 1, 0, 1, 0, 2, -6, 12, -1, 2], [5, 4, 1, 0, 2, 0, -164, 180, 3, -1], [2, 3, 1, 0, 0, 1, 118, -110, 1, 1], [3, 2, 0, 1, 2, 2, -39, -57, 2, 0], [1, 7, 0, 1, 0, 0, 140, -196, -1, 4], [2, 1, 0, 0, 2, 1, -189, 116, 4, -1], [4, 5, 1, 1, 2, 0, -48, -112, 5, 2], [5, 3, 0, 1, 0, 2, 131, 132, -1, 5], [0, 4, 1, 1, 2, 1, 18, 17, 3, 1]],
      techo: [["lector", 253, 362, 463, 921, 1088, 1324], ["bastidor", 234, 338, 462, 925, 1098, 1320], ["manifold", 246, 349, 472, 924, 1100, 1316], ["pasarela", 268, 359, 486, 945, 1120, 1344], ["cristales", 272, 375, 476, 914, 1108, 1272], ["averia", 262, 354, 484, 908, 1120, 1280]],
      suelo: [["camara", 277, 366, 492, 895, 1056, 1287], ["fractura", 282, 371, 466, 930, 1050, 1286], ["columnas", 245, 336, 472, 890, 1050, 1260], ["santuario", 273, 371, 475, 870, 1090, 1298], ["esclusa", 269, 380, 503, 958, 1150, 1324], ["rele", 244, 320, 434, 921, 1075, 1288], ["camaraa", 277, 366, 492, 895, 1056, 1287], ["camarab", 277, 366, 492, 895, 1056, 1287]],
      parts: {
        averia: { w: 1120, h: 448, out: '////ysrIxsLCvLq6uLWzsrCurqyrq6uqqqqqqqmoppiUfnl1dHR0c3JycGxqampoaGhoaGhoamxucHJ0hoWEg4F+fXt6eHh4eHdycnJybGxsbGpmZGRiXlVSUFBOTU1NTUxMTExMT05NTElGQD49PT09Pj4+Pjw7ODUyMjIvLy8tLSwsKikmIiIdHR0dHR4iIiImKSorLCwsMDQ3ODo6Ojs9Pj4/Pj4+Pj4/QUZKTk5QUVFWVltdXl5aVFRUUkxMTExMTE1OUFJUVldYWFhaWlpeXmBiYmJkZWZpbHBzZGRkZGZ3eHp7e4CChISFhYWGhoaGhoqKjZCcnqChoqKjpKaoqqqqqqqqqq6ytrq8vcDEx8fHyf///w==', thin: '8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8=' },
        bastidor: { w: 1098, h: 439, out: '////09LQzsfGxMC+vr6+uLi4uLi2sbCwraGenZ2amJSUkpCFgoKCfHt7e3p3dHRwZ2VlZWVlZmRhXlhYWFhYWDQuJCQkJBwaGBYUFBQUFBIQDgwMDAwMDA4ODhESFBQUFBUXGRsgJCMiIR4eHh4eHh4eHiAiIiIiIiIiIiIhIB8eHh4dHR0cGhcXFxcXGhweICQnKSosLCwsLDIyMjIyNTU1NTU1NTc5PEJERkhISEhITFBQUFZYWlpaWlpaWl1iZGZlZGRkZGRmaGpucHBwcHBwcnR8foCAgICAgoaIiIiIio6QkZSVlpiYmJiXl5eXl5qYmJiYmJydnaCsr7Kytri5uby9vb29w8XHztDQ0v////8=', thin: '8AAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeA=' },
        camara: { w: 1056, h: 422, out: '/////8rHwL69vLu6uLe1sK6trKysrKuqo6KgoJ6enp6enp6dnJyamZiWlpSSfXx8enp5eHh4eHZ2dXV1dXZ2eHh4dnZLSkhGREA+PTw6ODY2NjY2ODg4NjY2NTQ0MjAwLiIgIB8eHh4eHR0dHRwcGxoaGBYVFBQUFBQUFRYWCwoIBgYGBgYGCAkKDBYWFRQUFBQUFBYYGRobHBwcHBweHh4eHx8gICEuMDAyMzQ1NjY3ODg4Nzc3Nzc4Ojw8Pj9ERUhIS3h5enx8fn+AgH9/f39/f4CAgICBgoKEkpOUlJSUlJaYnZ+goqKjpKSkpKSmp66wsrO1tri6ury8vb7AxMXGyMr/////', thin: '8AAAAAAEAAAPAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAP' },
        camaraa: { w: 1056, h: 422, out: '/////8rHwL69vLu6uLe1sK6trKysrKuqo6KgoJ6enp6enp6dnJyamZiWlpSSfXx8enp5eHh4eHZ2dXV1dXZ2eHh4dnZLSkhGREA+PTw6ODY2NjY2Nzg4NjY2NTQ0MjAwLiIgIB8eHh4eHR0dHRwcGxoaGBYVFBQUFBQUFRYWCwoIBgYGBgYGCAkKDBYWFRQUFBQUFBYYGRobHBwcHBweHh4eHx8gICEuMDAyMzQ1NjY3ODg4Nzc3Nzc4Ojw8Pj9ERUhIS3h5enx8fn+AgH9/f39/f4CAgICBgoKEkpOUlJSUlJaYnZ+goqKjpKSkpKSmp66wsrO1tri6ury8vb7AxMXGyMr/////', thin: '8AAAAAAEAAAPAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAP' },
        camarab: { w: 1056, h: 422, out: '/////8rHwL69vLu6uLe1sK6trKysrKuqo6KgoJ6enp6enp6dnJyamZiWlpSSfXx8enp5eHh4eHZ2dXV1dXZ2eHh4dnZLSkhGREA+PTw6ODY2NjY2ODg4NjY2NTQ0MjAwLiIgIB8eHh4eHR0dHRwcGxoaGBYVFBQUFBQUFRYWCwoIBgYGBgYGCAkKDBYWFRQUFBQUFBYYGRobHBwcHBweHh4eHx8gICEuMDAyMzQ1NjY3ODg4Nzc3Nzc4Ojw8Pj9ERUhIS3h5enx8fn+AgH9/f39/f4CAgICBgoKEkpOUlJSUlJaYnZ+goqKjpKSkpKSmp66wsrO1tri6ury8vb7AxMXGyMr/////', thin: '8AAAAAAEAAAPAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAP' },
        columnas: { w: 1050, h: 420, out: '////zMrIxsbFxMTExMTCwL26uLa0s7KysbCwsK+urayqqKakpKSkpKSjopiUkpKQkJCQkJCQj49wbm5tbWxsbGxsbGxsbGxsbGxsbW5ucIiIhoaGhoaEhISEhISEhIWGhn56eXh4eHh3dnZ0ahIRDgwLCgoJCAgICAgICAgICAcHBwcHBwcICAgICAgICAgJCgoKCwwQTlBQUVJSUFBQUFBQUFJSUlJSUlJSUlNUODY0MzIyMTEwMDAwMDAwMDAwMDAwMDAwMDAwMDExMjI0NDg6hISQkpKSlJSUlJSVlp6enqSkpKSlqKmrrK6usLCwsLGys7S2uLy+wMPExMTFxsfIyv////8=', thin: '8AAAAAAAAMAABgf/AAfAAAAAHF//48AAAAPAAAAAAAAe' },
        conducto: { w: 804, h: 184, out: 'ICAgHx8eHh4eHh4eHx8fHh4eHh4eHh4eHh4eHh8gICAgICAgISEhISEhISEhISEhISAgICAgIB8fHx8fHx4eHh4eHh4eHh4eHR0dHR0dHR4eHh4eHyAgICAhISAgICAgICAgISEhISEhISEhICAgICAfHx8fICAfHx8fHx8gICAgICAgICAgIB8fHx8fHyAgICAgICAgICAhICAgICAgISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fICAg', thin: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=' },
        cristales: { w: 1108, h: 443, out: '////1dTSz8vJyMjGxsbGxcTDwsC+vLm2sq6srKioqKinpqOgn5+fn56dnJqYlZCQjoyHh4eGhoWDgHpsaWNhYWFhY2pudH6GhIOCfXp4dWJbVVJSUlJSWFticHh6eHRycnBwbmxqaGRjY2NjYmJiYmJgXFxcXFpYVlRUTj00KiQkIhwUDAwMDAwQGCAmLTQ8QkdHR0dQVlZWVlpdX2FiZmhqbGxqampmZmZmaGxsbGxwcnN1d3h5enp6enx9fn5+fn5+foCAgYGBgoeKjI6QkZKUlJSUlJSVl5qcnJ2dnp+fn5+gn5+fn5+fn5+fn5+goqWnqaqrq6ysrKyssLCxtrm8vsDAwMDAwMTIyMnKztHT1f///w==', thin: '8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHg=' },
        esclusa: { w: 1150, h: 460, out: '/////93c29rY19XU0tDPzszKysjIx8bGxMTEw8LCwsHAv768urm4trSzsrCtq6mmpKSioaCenp2cnJybmpiYlpSSjnBubGxqaVxaWFhWU1BPT09PUlVWVldYV1ZWVFJQTktIREJBQEA+Pjw7Ojk4NzY0NDIyLy4sKyoqKikpKCgmJSIhIB4cGRcUFBIPDQwMDAwOEBIUFhgaHB4gISMmJygpKioqKissLC4xNDU2Nzg5Ojo8PT4+QEBBQkRHSk1QUlRWVldXWFdWVlRPT09PUFJWV1hZXGhrbGxub3aQk5WXmJqanJycnp6eoKCio6SmqKqsrrGytLa3uLq8vb7AwMHCwsPExMTFxsbHyMjKyszO0NDS1NXY2Nrb3N7/////', thin: '8AAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAP' },
        fractura: { w: 1050, h: 420, out: '/////8rHxsTCwb++vby8vLu6ubi2srGwsK+uraysrKysq6qopqWkpKKioKCfnpyamJiYmJmampqampqamph8enp4eHh1dHJxcHBwcHB4h4aEhIOCgYB/fnx8enl3dXNxcXFxcG5tbGpqaGhnZmVkYmBeOjk4NjY0MzIvLi4uLi0sLCwqKigoKCgoPDw6Ojo2NjQ0MjEwMC4sKhIQDgsKCAYGBgYGBgYGGBgYMjAuLSsqKSgnJiYkIyIgHx4cHBoaGhoaHBwcHR0wMDA9PUBAQEBAQEBEREZgXl5cW1paWlpal5ianqCurq6urq6ur7CwsbKytri4urq7vLy9vsDCxMTGyv////8=', thin: '+AAAAAAAAAMfAAAAAAAgABxv/gAOIAAAAQAHg4AAAAA+' },
        lector: { w: 1088, h: 435, out: '////wsHBv7u0rayrqKioqKinpKGclpWUk5KQjoyMiIKCgoKEiIiIiIeHhoR/fnx6eHNoZmRjYWBfXFpaWllXUk9OTEtKSEZDQ0NDREREQD45ODc2NDQ0MC4uLi4wMDAwMDAwMDAwMC8vLi4uLCspKCgnJycnJyYmJiYmJiYmKSopKSkpJB0dHR0dJikqKioqKCYmJiYmJiYnJycnKCgoKCosLi4uLy8wMDAwMC8vLy8vLy8xMjIyMzM0NDQ0Njg4Oz5DRERFRkZEREREREhMTlBUWFpaWlpcYGBiZGZmaHZ6fH5+gYWGh4iIiIiIiIiIiIyNjY2NjpKUlJaYoKOmqKioqKiqrK2vur7AwcL///8=', thin: '8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw==' },
        manifold: { w: 1100, h: 440, out: '////zczJxsbGw8PDwsHAvbq0qaampqSkpKKinpqampmWj4qKioqKi4yMjIyKioiGgn5+fXx6dHRzcnJycnJzdHR0dHJycnJycHBubGhiYmBfXlxaWFRSUlJSUFBQTk1LSEM8Ojg2NDQ0NDg6PENIS01OUFBRUVFSUlJSVFNQTkxKSUhIR0ZERERDQ0NDQkJBQUFBQURGSEhJSkpMTE1NTlBQUFBQUExIRkRCQUBAQEBAQEBAQEA+Ozk2MycmJSQkJCQkJCYrMDQ2OTs9P0JGSEhIS05QUlNVWGJmaGpsbW5ubm5wcnNzc3N4eHh5fH6AgYKEnqKmqKqsra6urrCytLi9wsTGyMnKysrKysvMzM3///8=', thin: '8AAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAeA=' },
        pasarela: { w: 1120, h: 448, out: '////urKxrqypoqCdlpKSjYqKioiIiIeFgoKCgH58enZwbm5paWlmZmZmZmRkYmBfXFpaWlpaXF5eXl5eXl5eXVxcWlhUTk1NTElJSUlKSUdEREJAQEBAQEFBQkpOUVNUVFhbXV5gYWJkZGZmaGhqamtqampqampucHBxcnJycnR0dHR0dHR0dHNycHBwcHByc3R0dHR0dHR0dHJycnFxcG5ra2tra2xsamppaGhmZGRkYl9fXl1bWFJSUlJOSkJBQT8+Pj4+PkNFR0lLTExOUFBQUlNWWFpcXF5eXl5eXl5eXl1aWlpaW15fYGBhZGZmZmZmZmhsbm5wd3p7e4CChIaGiIiIiIqKio2SkpieoKOqrrCyt////w==', thin: '8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8=' },
        rele: { w: 1075, h: 430, out: '////z83KycfGxcTCwsLBwL69vLi2tLKurKysq6qqqainpqSgn56enJyampiUkIyIh4aEg4KAgH5+fn5+mJaTkpCQkI+Pj4+Pj4+QkJCQj46OjoyMi4qKioqKiYiGhIJ/empqaGZkYF5eXl5ebm5ubV9dXFpZWFVQTkxLSklIRzIvLCgmJCQkJC4uLi40NDMyLy0sKiooJB4SEhISEiAmKSorLC0wMTIzNC4uLi4lJSUlJiksMDRISUpKTE1PVFhZWltdcHFycnJydHd6hIaIioyMjo6Oj5CQkJCRkZKSkpKSlJ6hpKWmpqeoqKioqKusrKysra6ys7S2uLy9vsDBwcLCwsXGxsnLzf////8=', thin: '8AAAAAAAAfAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAeA==' },
        santuario: { w: 1090, h: 436, out: '////09LQzs3LysnIxsTCv7q5uLi3tK2srKysrKqpqKalo6KgnJqamZmZmZmZmI6Ojo6OjYyLioiFfn5+fnx8enl3YGBbUE5MTEpIR0dHR0dISkxNTlBeYGtnZWM8PDYqKCcmJCIgICAgICAhIiQmKCgqODxOTUxKSEZCJiQcEQ8ODQsKCAYGBgYGBgcICgwNDhASHiUmQ0ZISkxNTjw6KykoJiQjIiAgICAgICIkJScoKiw8PGJlZ2xgXlBOTUxKSEdHR0dHSEpMTU5QXmBgeHp7fH1+fn5+homKjIyNjo6Ojo6YmZmZmZmampufoaOkpqeoqqusrKysra62uLi5urrAwsXHyMrKzM7P0NL/////', thin: '8AAAAAAAAAAgAAAIAAAAAAAAAAAAAAgAAAIAAAAAAAAAB4A=' },
      },
    },
    '11': {
      rows: [[0, 0, 0, 0, 1, 1, 34, -174, 1, 1], [2, 1, 1, 0, 1, 2, 62, 34, 2, 5], [5, 4, 0, 1, 2, 0, 135, -124, 5, 1], [1, 5, 0, 1, 1, 2, -6, 12, -1, 2], [3, 3, 1, 0, 2, 2, -164, 180, 3, -1], [4, 2, 0, 0, 0, 2, 118, -110, 1, 1], [2, 3, 0, 1, 2, 2, -39, -57, 2, 0], [0, 4, 1, 1, 1, 1, 140, -196, -1, 4], [1, 0, 1, 1, 2, 2, -189, 116, 4, -1], [5, 5, 0, 0, 1, 1, -48, -112, 5, 2], [4, 1, 1, 1, 2, 1, 131, 132, -1, 5], [3, 2, 0, 1, 1, 2, 18, 17, 3, 1]],
      techo: [["ostiones", 238, 348, 454, 995, 1148, 1316], ["cirripedos", 238, 348, 454, 995, 1148, 1316], ["fosil", 238, 348, 454, 995, 1148, 1316], ["colgante", 238, 348, 454, 995, 1148, 1316], ["colmillos", 238, 348, 454, 995, 1148, 1316], ["mejillones", 238, 348, 454, 995, 1148, 1316]],
      suelo: [["costilla", 238, 348, 454, 995, 1148, 1316], ["venera", 238, 348, 454, 995, 1148, 1316], ["terrazas", 238, 348, 454, 995, 1148, 1316], ["nautilo", 316, 418, 508, 995, 1148, 1316], ["chimeneas", 238, 348, 454, 995, 1148, 1316], ["gorgonia", 238, 348, 454, 995, 1148, 1316]],
      parts: {
        chimeneas: { w: 1148, h: 459, out: '//////+6urq6ube0s6Cei4mGgoCAfnx6eHh4d3Z1dHR0dHR0dK6opqSal5aUk5KSkpKSkpOysrKysrKytLS0tLS0tLS0tLS0tLS6urq6uLakpKOioKCgoKCenpybmpiYl5aWlpaWl5eYmJiYmJeWlZOQjo6NjIyMjIyMjIyLiomIiIiHhoWFhYWFhnh3dnZ1dHNycnJycnFwb2xqaGhlYmJfWVlVVFBQTEo+PDs4JSAeGhgYFxYUEhAQDw0MCgkIBgUFBQUFBQQEBAICAQEBAQECAgIBAQEBAgICAlxmZmxucJaanJycnp6gnp6enpycnJycnZ6goKChoqOnqKipqampqaqqrLDItra2tra2tbW1tbW2uru8vL6///////8=', thin: '+AAAADgAGAAAAIAAAAAAAAAAAAAAAAAAAAAAMcAAAAB+gAA+' },
        cirripedos: { w: 1148, h: 459, out: '///////Ix8bFxMLAvr6+vr7AwMLCw8TExMTExMTExcbGxsTEw8LBwL68u7q6ubi4uLi7vL28vLy8vL+/ubm5ubm4uLi3trWyrKqqqKWinpuYloqIiIiIiIyQkpOUlJSWl5eXlpaVlJOSkI6MioiGhoZ4dnJubm5ub3FycGxjYGBfX19fYGBoamhkWFdVUk1MSkhFREI+LCsqKioqKiwwMC8uKiEcGhgXFhUVFRUVFhcaHCIlJygpKiwyNjY2Njk5OTk5OjxAQEBAQEJIWFpaWlxeYF5WVVVVVVVWVlhgYmVrbHBwcHBxdHaampiYmJiYnaCgoKKorKysrrGysrKysrKysrKysrKysrKytLa2t7q+wsPExMTExcbI//////8=', thin: '+AAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAD+AAAAAAAA+' },
        colgante: { w: 1148, h: 459, out: '///////GxMPCwcHBwcHGxb69u7m2trSyrKysrKywtLa2uLq7vLy8u7m2s7CsrKysq6qnnpyYmJeWlJKRkJCQkJSYnJ6enp6enp6foqOkpKSkpKKgnp6cm5qXj42MioqJiIaDgH54dnZ2dnaAhIiKioqKjY2MioWEhHZycnJycHBvbGxqampqam5xcGZmZmZmZGFcT09PTkxEQD4+Pj4+QkRERERKTE9RUlJSTUlJSUlKSkpKTEpKSkpKSkpQUFBTVlpaWlpeYmRmaGlqbnBwdnp8fX19goiOkZOUlZWWmp6foqKgn5ybmJGQj46MjIyMjI+Ul5iam6GssLK2uLm5uLW1tLS0tLS+vr6+vr6+vr6+vr7AxMbIysrM//////8=', thin: '+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+' },
        colmillos: { w: 1148, h: 459, out: '///////RzsjGxMG8urKysrKys7q8vLzGx8bGxMLAu7q6uLe0sa6sqqqqqqqqrrCwrq2qpqSfmpiUkIyMjIyMkJKUmJqanaGjkpCNjY2NjZSUk5KQjouLi4uLiomIh4eGhIOAfXp6enp6fX+AgoSFhoeIi5CRkpKSkpKSlpeYlo+JiYmJi4yMjIyKh39+fnx8fHx8ho6QkpCMjIxwampqampsXVRLS0tHRjw0NDQ0LygnIhwYDw8PDw8QEhQWHiAiIiIiJSksMDg6PDw+QURKT1BQUFRVXF5eXmJmbGxwdnp8foiMjpWXmJycnJ+fo6anqKiop6aioqKioqSoqa+ysrK0tri8vsDDxcbHyMjHxsTBwMDAwMLDxsnM//////8=', thin: '+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+' },
        costilla: { w: 1148, h: 459, out: '///////MzMzMzMzKysnIyMjHxsTCwL68uLe2trW0tLOysLCvr6+vrq6urq6urq6vsLCurqysqqqppKSkpKKgnp6cmJSUko6OjYqIhYWBgH58cGxsamdkYmJgXV1dXFtZVk5OTk5KSklEREJAPDs6Ojo4ODY2NjY2Njc0MjAwLi4sKikoJiQjIB0aGBcVFBMSEhAQDg4ODg4ODg4PEBAQDg4ODQwMDAoKCgkICAcGBgYGBgYFBQQEBAQEBAQEBAQEBAQEBHR1dXV1dnZ2dnZ2ioqLjIyOj4+QkJCQkJCQkJCQkZGRkpKSlJSWmJiYmJmZmZqampqampqdury8vLy8vLy+vsDCxMXGyMjIyMrKysrMzc7Ozs7P0NDQ//////8=', thin: '+AAAAAAAAAAAAAAAAAAAAAAAAA//////8AYAAAAAB4AAAAA+' },
        fosil: { w: 1148, h: 459, out: '//////+urq6urq2qp6KioqCenJeUlJSUlI+PhoODgoB/fXlycGpnZ2dnZGJeWVZSTU1NTU1OUFJSTk5OSEREQTw8OjY2NjY2Njg6PUFCQkIwLCoqKipJRj46Ojo6OkxMT1BQUFRUVFRUVFhaWmZoaGhqampqbGxwcG9vb29wcnR2eHp6eXh3d3d3eHp+fn5+fn14eHh4eHh4eHh4eXp6enx8fHp5dHFxcXFxcnZ3eHZ2dnZ3eXp8fX5/gICAgoSEhISEhISGh4iIh4aFg4KCgoKCgoKChoiJiYmKjIyKh4aGhoaGiIiJjpKUlZaXl5aUlJOSkZCOjo6OjpCSmp2eoKCkqbGztLS0tLS0uLu7u7vAvr6+vr6+wMTG//////8=', thin: '+AAAAAAAAAAAAIQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+' },
        gorgonia: { w: 1148, h: 459, out: '//////+amJaUko+OjIyMjIyLiYmJg4GBgYGIiIiIiImIiIiGhoaGhIKCgH9+enl4d3Z1dHNybGxsbGxubGpoZ2VjYF5cW1o2NjY2Njk5KioqKioqMjMuLCopKCUlJSUlPDw8PCAgICAgIDo5ODg4NjY2NjZiYmJiYmJkZGRvb3BwcHBwcHFyc3R1c3Nzc3JycnJydXZ2dnd6enqMi4uKiIaGhoaGhoaHjIyMjI+QkJKSk5OUlJSUlJKSkpCQjo6OjpCQkJCQkpKSkpKSkpKTkZCQkJCQk5OYmJiZmpqbnLa2tra2trq6urq7u7q6urq4uLa0tLS0s7KysbCwsLCwsLCxsbGxsbGwsLCwtra2uLi4uLi4uLq6u7u8//////8=', thin: '+AAAAAAAAAAB8AADD8HwAAAAH+AAAAAAAAAANgAAAAAAAAA+' },
        lecho: { w: 1616, h: 151, out: 'EBEQEBAQEA8ODg4ODg4NDQwMDAsKCgkICAgHBgYGBgYHCAgICgoKCgoJCAgICAgICAUEBAMCAgICAgMDAwQEBAUGBgcICgoKCgsMDQ4OEBAODAwMDAwMDw4KCQgICAgIDQwMDAwMCwsKCgkICAgHBgYGBQUFBQUFBQUFBQUFBQYGBggICAkJCgoKCgsMDA4ODxAQEBAQEBAQEBAQEA8ODg4ODg4NDAwMDAwNDg4ODg4ODQwMCgoJCAYFBAQCAgICAgICAgEBAQEBAgICAgICAgICAgICAwMDBAQEBQgIBgQEBAQEBAQFBQYGBggICgoKDAwODg4QEhISEhEQEBAQDw8ODg4ODQ0MDAwMDAwMDAwMDAwKCQkJBgYGBgYGBggKCwwPEBAQEBAQEBAPDg4ODQwMDAsKCQgIBwYGBQQEBAMCAgICAgICAgMDBAQEBAUFBgYGBgYGBgYGBgYGBgYHBwYGBgQEBAQEBAQEBAQFBQYGCAgJCgoLDAwODxAODg4ODhANDQ0NDQ4QEBEREREQEBAQEBA=', thin: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' },
        mejillones: { w: 1148, h: 459, out: '///////Avry5qqenp6enqqysrKuqqKSfmpiWkpGQjo2Mi4iEgHx3cW9ubGxraWhoaGhoanB0eHp7e3t+gIOEhYaFhISDgoB8eHJycnJydHJwa2hmZGBeXVpWVFJRUE5OTk5OTlFVWFlaYGRoamxubnBydHV2dnh4eHd2dnZ2dnZ1dHNycXBuamZkYmJiYmNmaGhoaGhpaGZkY2NjY2NkZWZoaWpqamloZmRgXVxaWllWVFBOTEtKR0NAPj4+Pj5BRkhKTVBSUlJSWFxfZGZmZmZmamxucHB0eHt8fn5+fnx6eHR0dHR0dnh4enx/goSGh4iMjpCQj4+Pj4+PjoyIgoKCgoKDhoeKkJSWl5iaoaSmrK6vsLCwsrK0//////8=', thin: '+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+' },
        nautilo: { w: 1148, h: 459, out: '//////9aWVZWVE5OSUlGRkVEREREQkFBQUFAPz48PDw8PD4+PTw8PDw8PDw8PDw8PkBAQGVoaGtra2tubnJydHR2dXRzc3JycnJycnJzdHJwbm1samhmZmRkYmJiYmJgYF9eXVxcXFxcW1paWVlZWVlZWVhYWFhYWFxcXFxcXFxcXV5fYGJiYmJucHBydHV2d3h6e31+gICAgIKEhISEhYaHiIeHh4eHh4eGhYSEgoKAgICAfnx7dnZ0c3JxcHBvbm5sbGxsbGppaGZkZGRiYF5eXFtaWlpaWlpaWllYVlZUUlBQUE5NTU1NUFJSUlJSUltbXFxaWlpaWlqGiYqKi4uNjZCQkJKSk5SUlpqbnJyeoKKioqCgoKCg//////8=', thin: '+AAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcA+AAAAA+' },
        ostiones: { w: 1148, h: 459, out: '///////Bvby8vLu6uLWwqqmkoJ2YlZSUlJSUmJeVkpCQkJCOjIiFfnx4eHh2cmxnZmJZVVJSUlJPS0I+PTo0LywkHh0VExMTExQdISYpKjA2ODw+RkpMUFheYGJjZGRpa2xub3B0eICFh4iIiIiIiImLkJSWl5iZmpucnp6fn6Cfnp6cnJycnJ6foKGioqWorK6wsLK1t7i5urq6urq5ubm5ubq7vLy+wMHCw8TExMTEw8LAv7y6ubm5ubi4trSysbGxsbKysK6sqKeloqCcl5aWlJCMiYiGhYWFhYWHioyNjpCQkpSWoKWoqqqqrrK0tri5ury9vr6+v7/AwMHBwsTGx8jJysrKysrKysrIx8bGxsbGxsjKyszM//////8=', thin: '+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+' },
        terrazas: { w: 1148, h: 459, out: '///////JycjIxcXEwMDAvry6trSysrCuqqmmpKSkpKSlqKqqqKimoKCgnZyamZeXl5eXlJSTk5OTk5OioqGgnpycmpqampqampmYmJaUdXRzcnBwb25ubmxsampqamhoaGZkZGRhYWFhYWBfXFtbW1tWVlRUVFRUUk9PTkpIRkVFRUVFTk1NTU1NTk5OTkxMSkpJSUlJSUpLS0tLTExMTExMTExMTk5OTk5DQ0NDQ0NKSUZGQ0ItLS0tLS0tNDAwLiwsLCwsMlJUVFVUVFJSUlJSUlJSUlJSUlJQUFBQUFBQTk5OTExLSkpKSkpLTExMTk9QUFFRUFBPTk5OTk5PUFBQUVJSU1NTU1RWV1hYWVmTlJSVlZXOzs7O//////8=', thin: '+AAAAAAAAAAAA5+AAAAAEA/AAAAAAAAABgAAAAAAAAH///w+' },
        venera: { w: 1148, h: 459, out: '///////AwL69vLy7uri2tLOysbCwsLCwsbGxsbGwraqqqqqqqqqopqSkpKSjoqKioqKkpJCOjo6OlpaQkIxvb29vcnJycnJ8fHx8fX19fX9/gICAgoKCgoKEgoJ/fnx8fHx4eHh4d3Z1dHJvbm5ubm5ubm5ubm5vcG5ubm5tbGxqaGZkYmBeXFxbWlZRUUpJRkZERERDQkBAPj04ODIyMjAuLCwqKCgoJyQgHhwWFA8MCggICAgIHh4eHiAgICAgICIiIiIhIB8eHRwbGhoaGRgXFxYWFRUVFRUVFhYWGBgYGBgYGFxbW1tbW1xcXF5eX5+foKCipqqtrqqqqKioqLGxs7OztbS0srKxsLCwsLCxsbGxsby+v8DA//////8=', thin: '+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAg/////gAAAAAA+' },
      },
    },
    '12': {
      rows: [[0, 0, 0, 1, 2, 1, 3, -93, 2, 1], [2, 1, 0, 0, 0, 2, 64, 47, 1, 3], [1, 3, 1, 0, 1, 1, 78, -46, 5, -1], [3, 4, 0, 1, 2, 0, -70, 35, -1, 0], [5, 5, 1, 1, 1, 1, 18, -155, 4, 5], [4, 2, 0, 0, 0, 2, -87, 70, 3, 4], [2, 3, 1, 1, 1, 0, 27, -64, 2, 3], [0, 4, 1, 0, 2, 1, -149, 42, -1, 0], [5, 0, 0, 0, 1, 2, 36, 99, 0, 1], [1, 2, 0, 1, 1, 0, 110, -98, 5, -1], [3, 5, 1, 0, 0, 1, 24, -123, 1, 2], [4, 1, 1, 1, 1, 1, -59, 70, 3, 5], [2, 0, 0, 1, 2, 0, -31, -104, 5, 0], [0, 3, 1, 1, 0, 2, 47, 77, -1, 4], [3, 4, 0, 1, 1, 1, 37, 105, 4, 3], [5, 5, 1, 0, 1, 2, -135, 19, 2, -1], [1, 2, 0, 0, 2, 1, 11, -37, 1, 5]],
      techo: [["tobera", 245, 314, 364, 989, 1140, 1316], ["rotura", 245, 352, 456, 989, 1140, 1316], ["hangar", 245, 352, 456, 989, 1140, 1316], ["intercambiador", 245, 352, 447, 989, 1140, 1316], ["anillo", 245, 352, 456, 989, 1140, 1316], ["pasarela", 245, 352, 419, 989, 1140, 1316]],
      suelo: [["quilla", 245, 352, 456, 989, 1140, 1316], ["turbina", 245, 352, 456, 989, 1140, 1316], ["puente", 245, 352, 456, 989, 1140, 1316], ["cuadernas", 245, 352, 456, 989, 1140, 1316], ["reactor", 245, 352, 456, 989, 1140, 1316], ["esclusa", 245, 352, 456, 989, 1140, 1316]],
      parts: {
        anillo: { w: 1140, h: 444, out: '/////8O4uLi4sLCwsLCysrKysbCqqqqpqKakoJ2OdnZ2dnZ2dnZ2dnh4eFBQUFBRUlJQTEY2NDIwKigoKCgnJSEaGBcWExAMCgoKCgoODAsKCAcHBwcHBgYEBAQEBFJUVlhZWlpaWlhXVlZWVlZWVlVUUlJQTURELCooHBsbGhYWFhYWGBwgIyYnKSwuMDEyMjIyMjdARkpNTlBSVFZYWVpaWlpaWlpcXlBQUFBQUlNUVlZWVlZWWFxgYmRlZmZoamtsbm5wcHBwb25ubm5ub3J1dnh4eXp6eXh4d3RxcXFxdHh6fH6AgYGBgoOGiIqKjIyOkJKTlJWWl5iYmJiYmJiYmZucnqCgqKyusbS2t7i4uLi4ubzAw8X/////', thin: '8AAAAgAYAAAAAAP8AAAAwAAAAAAAAAAAAAAAAAAAAAAAAAB4' },
        conducto: { w: 1066, h: 170, out: 'UywAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQFBQYFBQQEBAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQEBAUFBgYGBgYGBQUEBAICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBAQEBAMCAQEBAQEBAQj/', thin: 'YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYA==' },
        cuadernas: { w: 1140, h: 450, out: '/////9DQ0NDQ0NDOzMi8uri3trW0srCvrqysrKyssLCuraqqqaelopybmIqJiIaEg4KAf358e3p6enp6hISCgH58eXZ0cWxqaWZlY2FgX19fX2VmZGJgYF5dWlhUS0lIRjIxLy0sKigmJCMhIB8fHx8mKCYmJCIiISAfHhwVFBMSEA4KCgkICAcGBgYFBAQDAgICAgEBAAAAAAAAAEdGRURERERERJCPjoyHeXd2dHRycXBubWxra2pqampqaqKioqCgnpyQj42MioiIhoaGhoaGhoa3uLi5vL6+vr6+vr28uq+urKuqqKampqamzs7Oz8/Pz87OzMLBwMDAwMDOz9TV1tXU1NTT0tLQ0M/OzczMysrKytLW1tb/////', thin: '+AAAAAAAAAAAAAAAAAAAAAAP///8AAD8AAHwAAB4AAAAAAD4' },
        esclusa: { w: 1140, h: 450, out: '/////8fGxMLAv7+/v8DAvr27uri0sqakoqKhoJ2alnZ0cG5saT46NjQxLiwqKCcnJyYkIiAeDgwLCggHBgQEBAQEDAsJCQcGBgQEAgICAgICHBweHR0cHBoZFhUUFBQTEhEQEBAQECgqKioqKioqKCcnJiYlJSUlJS9DRkhISEpOUG90dnZ2eXp7e3x8fHx8fHx8fHx8fHx8fHx9fpSWmZqanJ6goKGhoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiorq6urq4uLi4uLi4vr/AwMDAwL++vr28uLe2trS0s7KysrKyysrKyszMy8rGxsXFxcXExMPCwr6+vLy7urm5ubm50tLS0tL/////', thin: '8AAAAYfAAAAAAYAABgAAQcAAAAAAAAAAAAAgAAAADAAAAHD4' },
        hangar: { w: 1140, h: 434, out: '/////8rKysrIfHx8fHx9fn5/fnx8fHx8fHx8fHx7enh0c3Nzc3R2eHh4eHZ2dnRbW1tbW1tcXF1cXFhPT09PUFJSVFRVVVRUUFBQUFBQTk5MSTo4ODg4ODg4ODg4OTk4NjIyMjIwGBgYGBgaHiAiJCQlJigrLS4wMDEyMjEwLy4sJiYkIAICAgICBAQGBgYGBgYGBgYIDA4PEBAQDg4ODg4QEBQYGh0fICIkJykqLC0uLzAwMDI5PD5AQkVHSEhOUlRUVlZWVlBKSkpKSk9SUlJSUlVYWVpcXV5kam5wcnR1dnZ4enp7enp2dnZ2dnqBhoqMjo6PkZKTk5KQjIyMjIyOk5ianJ2enqClqKqsrK2urq+ytMPHysv/////', thin: '+H+AAAAAAAAAAAAAAgAAAAfwAAAAAAAAAAAAAAAAAAAAAAD4' },
        intercambiador: { w: 1140, h: 394, out: '/////7q4trSioqKioqGEhISEhIKCampqampramhoaGZkYFhVTk5OTlA4NDAuLCsqKSgoKCgoKCgoKCgqKCQfGhcTEhIQDw0KCQgGAgEBAQAAAAAAAAAAAAIEBQYGBgYGBgYGCQ4SFRYYGiImKCgoKDAxMC4sLCsrKysrKyssLi4wMDAwMDA0ODw+R0xKSkpKSkxMTlBOTExMTExMTExNTk5PT09PUFVZWlpeYWRlZmZmZmlqamlmZGJiYmJiYmJiYmNkZGRlUlJSUlNUVFRUUlJSUlJUWF1gYmNmaGpqampqa2xwcnR2eHp6fHx9fHx5cXFxcXJ2en2AgYKHjI+QkI6Ojo6QkZSanqCgoaWoq62srKysrLK2trb/////', thin: '+AIEAAAAf4AAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAAD4' },
        pasarela: { w: 1140, h: 370, out: '/////6yqpKSkpKKhn5NhYWFhYmJjYmBgXFVVVVRUODQyMCwoIyMjIyMiICAgICAgHh4eHh4gICAhIyYoKissLCwsLi4uLi4uLi4tLSwsLCsrKysrLCwsLCwtLS4uLi4tLS0tLTAyMzQ0NTU1NTY4ODg4Ojo6Ojo6Ojo8PD09Pj9AQEBAcHBvbm5sa2pqampqamhmY2NjY2NdXV1dXWBkZGZoaGlpaWlqamxsbGxucHF0dnh5enp8fHx8fHx8fHZ2dnZ2dnp+gIKChISEhYaHiIqKiouLi4qKioqKioyMjIyMjI6Oj4+OjYqIiIiIiI2PkJGSlZaYmJqam5ycnJycnJycnJ6foKCfnpqampqan6CipKanqKioqKn/////', thin: '+APgAgAAAAAAHg8eD4v///AAAAAAAAAAAAAAAAAAAAAAAAD4' },
        puente: { w: 1140, h: 435, out: '/////8fHxsTDwLi3trSzsrCwsLCwsrOysrCwrqqpqJCOjYyMioiFgHp2dnZZWFVSTklEQB8SEQ8ODg4ODg4NDAgCAAAAAAAICg0ODg4ODg4ODg4PEBAQEBESEhISEhQUHB4gIiQlJiYjIhgYGBgYIiYmJiYnKCgoKCgpKioqKywuQkJCQkJCQ0NEREREREVFRkZIVFZYWlpbW1tbW1tbXFxcXFxdXl5eXl9gYnFycnR0c3JycnFwcHBwcHB2dnZ4eXp6enp6enp6enp6e3t8fHx8fH2AkZKTlJWWlpeYmJiYmJiYpqiqqqysrq6vsLCwsLCwsLCysrKzs7S0vb7AwsLCw8TDwsLAwMDAxMXGxsbGx8jKysrMzMz/////', thin: '8AAAAYAPDAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAB4' },
        quilla: { w: 1140, h: 451, out: '/////83MysjGw8LAvry6ubi4uLi4uMTFxsbFxMTCwMDAwMC+vr28urm4tbSxr66urq6urKyqqKajo6OioqKhoKCenZyamJaOjIuKiIaEgoCAgH58fHt7e3t7g4KCgH9+fHx8fHt6eHh4eHh4fX19fX19fHx6enl5eHh3dnV0cnBubm5ubmxsamhnZmVkV1ZUVFRUVFJRT01LSEZEQkJCQkZJSUhIRkZEQUBAQD49PDk1NDIuGBYUEhIQDw4NDAsKCggIBwYGBQQEBAMCAgICAQEBAAAAAAAAAGFhYWFhYZqampqZmJiYl5aWlZSUk5KSkZCQj4+Pj4+Qj4+Ojo6NjIyMjIyMjIyMjNLQ0NDOzszMzMzM2NjY2Nj/////', thin: '8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAA///gH/////gAD4' },
        reactor: { w: 1140, h: 452, out: '/////83KycbEwsDAwMDAxsbGxMPAwMC+vbu6uLWwrqypqKalpaWlqquqqKempKOhn5yal5COioiGhoaGjY6OjoyKiomIhoSCcG5sa2poZ2ZmZWRjYmJhYWFhYWtsbGpqamloaGZkYWBeXl5eXmJjYmJhYF9eXFpZV1VUUk9MSEVCQDw7Ojo6OjpISElISEdGREJCQkJCQkFAQD49PDk0MjIYFBIRDw4MCwoICAYGBQUFBQUIBwYGBQQEAwMCAgICAgICAgICAQEBAQAAAAAAAAAAKiosLCwsLCsrKysrZWZmZmh1d3l7fH5+f4CAgYKCg4SEhYWGhoaGhoaGhoaGhqOmpqenp6e4uL28u7q4uLi4uMzNzc3NzdL/////', thin: '8AAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAB/APAAAAAMAAED4' },
        rotura: { w: 1140, h: 431, out: '/////8zMzMy+vLq6urq6urq4uLasrKysq6qooqCem5aRkZGRkpKTkpKRj42LhoSEhISDgXx5dXBwcG9ubGpnZGNiYF5aWFdWVFBQT05OTk5OaWxucHJ0dXV1dXZ3eHp8eHh4ZWJgYGBgYIyMjY2NjY2NjpOUlpaWlpeanJydnJycnJygoqKioqKioqKioqOjoqJ2dnZ2dniOjpKYJCQAAAAAAAEEBgcICAoOEBESExQXHCsyODw+TE5OUSIdGhoaGiQoLC4vNjpQVlteYWNkKioqKiotMDIyMjY8PlJXWl5faGpsaGhoaGhqa2xwdnp8f4CCg4SDgICAgICKjJCSk5SWl5iZmpqampqanJ2orLCysrS0tMLExsj/////', thin: '+IAAAAAAAAAAAYAAD8AAAAAAPA+AAAAYAAGAEAAAAAAAAAB4' },
        tobera: { w: 1140, h: 323, out: '/////5SUlJOSg4ODg4OEhGREREREREVFRkhKS0xMTEtKSkpKSkpKSUY7OjgyLCogHR0dHR0/Pz8+PTw4NTQ0MjEvKyoqKCUiGxgYFhYWFhYkJCQjIB4cGxoaGRgWFRQUFBQUFBISEA8ODQwKCQgIBgQDAgICAgIMDg4OFBYYGhwdHR0dJCgsMjQ0NDQ0NEVISktMTExMUlRVVlZWVEBAQEBAQERITE5QUFRWVldYWFhWVFJSUlJSUlNWV1hYWDs7Ozs7PDxAR0pRVlhdYGBgYGJkZmZnZmZmZmhrbW5ublRUVFRUW2NnaWpscHJ0dnZ4eHl5eHh4eHh8fX19fX1mZmZmZm1ydH2Agn5+fn5+gISIioyMjIyOkJX/////', thin: '+AD/AAAAOAAAAAAAAAAAAAAAAAQAAAACAAAAAAAAAAIAAAD4' },
        turbina: { w: 1140, h: 453, out: '/////9TU1NTS0MfEwsHAwL69vLy8vLzCwsLCwcC/vr28uri0qKinpqSjoqKioqKiqqysrKysq6uqqqimpqampqampKOioJ6cm5iYmJiYmJiXlZSShoWEg4KCgIB+fXx7enl5eXh4eHd2dXNwbm5tbW1tcHBvbm5sampoaGZkUE5NTEtKSEdGRENCQkJCQkhISEhHRkRCQD45ODc2NTU1NTQ0MjAaGBYVFBIREA8ODQwLCgoJCAgHBgYFBAQDAwICAgICAQAAAAAAAAAAAAAAAAAAFhYWFhYcHh8gICEgICAfHh4eHh4eJiosLjAxMjIyMjIyNDY4OTo7PT9DRkdISkxOUFJUVlqMqsjIx8bGxsbQ09TV1dXV1dX/////', thin: '8AAAAAAAAAAAAAAAAAAAAgAAAAAMAAAAAAPAAAAAAAAPgAB4' },
      },
    },
  };

  // The eight side stages that are one single drawing from end to end, as in the viewers of the author, in their last version: «Desguace orbital» (place 01), with its «Gancho articulado», «Falla Glacial» (05), «Forja solar» (06),
  // «Jardín orbital» (07), «Colmena de ámbar» (09), «Archivo criogénico» (10), «Arrecife abisal» (11) and «Pecio partido» (12). Their stretches, their pieces and how far each one comes out are in strip-map.js (scripts/yards.py).
  const { sin, cos, round } = Math, along = (n, every, wide, from, seen, turns) => [0, 1].map(floor => q => [n, wide(q), q * every + from, seen(q), turns && q % 2 !== 0, !floor]);
  // Measured as in those viewers, in pixels: the way is `high` of them, that is, `k` units for each. A stretch is `step` long. Every picture has one scale for its two axes: a piece that comes out less is only deeper in the ground.
  const STRIP = {
    // `wall`: how large the floor and the ceiling are, in parts of that (the author asked for them 40 % smaller). What stands on them, the backdrop and the air keep `k`.
    step: 1024, high: 1152, k: 544 / 1152, wall: .6, neck: 274, room: 360, quiet: [1, 25], // `room`: least height left between floor and ceiling. The first stretch and those of the hall of the boss are low
    // `shift`: how much further its ceiling and its floor begin; `lean`: the same for one piece, towards where it looks. `rank`: which pieces of the floor go under the others (less than 0) and over them.
    // `step`, `quiet`: those of a place whose stretches are shorter. `bridge`: what hides each joint, behind the two pieces: how wide it is and how much of it is seen (strip-map.js says which one).
    // `tight`: in how many stretches, one far from another, the ceiling and the floor have a large outcrop, until what is left is `neck` units: those that an icicle shuts, for it is never drawn larger than it is. The pieces are never larger than they are either (1 / `wall`).
    // `hall`: what is seen there of the ceiling and of the floor. `fill`: the rock of the very edge. `every`, `base`: what goes behind the joints of the ceiling and of the floor, all along: [picture, wide, from, how much is seen, mirrored, upside down].
    '05': { tight: 5, shift: [0, 32], hall: [215, 215], fill: ['#13344c', 30], every: [205, 205], base: [q => ['boveda', 560 + 150 * Math.cos(q * 2.1), q * 205 - 162, 122 + 24 * Math.cos(q * 1.9), q % 2 !== 0], q => ['enlace2', 492, q * 205 - 162, 94 - 5 * Math.cos(q * 2.7)]] },
    '06': { tight: 4, rank: { colada: -1, cuchilla: 1 }, lean: { cuchilla: 58 }, hall: [215, 215], fill: ['#191321', 8], every: [637, 637], base: [0, 1].map(floor => q => { const w = 960 + Math.round(63 * Math.cos(q * 2.37)); return ['fallas', w, q * 637 - 155, w / 2 - 18 + 13 * Math.sin(q * 2.24), q % 2 !== 0, floor === 1]; }) },
    '09': { hall: [215, 215], fill: ['#341328', 23], every: [318, 318], base: ['celdas', 'cascada'].map(n => q => [n, 544, q * 318 - 50, 116 + 9 * Math.cos(q * 2.35)]) },
    '01': { rank: { destructor: 1, trituradora: -1 }, hall: [215, 215], calm: 'propulsor', fill: ['#2c1c22', 35], every: [1024, 887], base: [q => ['viga', 1024, q * 1024, 54], q => ['muelle', 887, q * 887, 48]] },
    '07': { rank: { biodomo: 1, helecho: 2, reloj: 1, estanque: 3, torre: 1 }, hall: [215, 215], fill: ['#132526', 5], every: [843, 843], base: along('raices', 843, q => 1048 + round(72 * sin(2.7 * q)), -426, q => (1048 + round(72 * sin(2.7 * q))) * 103 / 1048 - 19 - round(14 * cos(2.3 * q)), true) },
    '10': { rank: { camara: 4, camaraa: 4, camarab: 4, fractura: 3, columnas: 2, santuario: 3, esclusa: 3, rele: 1 }, hall: [215, 215], fill: ['#111129', 107], every: [804, 804], base: along('conducto', 804, () => 804, -113, () => 184), bridge: (i, s) => [round(567 + 102 * sin(1.42 * i + 3 * s)), round(133 + 55 * cos(i * 3.78 + s * 2.7) + i % 3 * 28), 6] },
    '11': { rank: { costilla: 4, venera: 3, terrazas: 1, nautilo: 4, chimeneas: 2, gorgonia: 3 }, hall: [215, 215], fill: ['#06132a', 39], every: [1616, 1616], base: along('lecho', 1616, () => 1616, -113, () => 138), bridge: (i, s) => [round(512 + 100 * sin(1.35 * i + 3 * s)), round(116 + 49 * cos(i * 3.78 + s * 2.7) + i % 3 * 26), 8] },
    '12': { step: 960, quiet: [1, 27], rank: { quilla: 3, turbina: 3, puente: 4, cuadernas: 4, reactor: 3, esclusa: 1 }, hall: [215, 215], fill: ['#160f17', 36], every: [1032, 1032], base: along('conducto', 1032, () => 1066, -147, () => 147, true), bridge: (i, s) => [round(619 + 93 * sin(1.37 * i + 3 * s)), round(142 + 34 * cos(i * 3.65 + s * 2.7) + i % 3 * 26), 8] },
  };
  // The Undermine and The Hollow Choir are two of them in other colours (scripts/dress.py): the forge gone cold and the ice turned to crystal. `of`: whose pieces they are, and `back`: they begin from the other end, as in a mirror.
  for (const [art, of, fill] of [['02', '06', '#1d1713'], ['04', '05', '#2a1450']]) { STRIP[art] = { ...STRIP[of], of, back: true, fill: [fill, STRIP[of].fill[1]] }; STRIPS[art] = STRIPS[of]; const tusk = SHAPES[of + '/colmillo-jefe']; if (tusk) SHAPES[art + '/colmillo-jefe'] = tusk; }
  // Whose drawing a stage is.
  const drawnBy = art => STRIP[art]?.of || art;
  const stepOf = art => STRIP[art].step || STRIP.step;
  // The nozzles of the forge (rules/lane-jets.js), with the seconds of each part of their cycle, as their author left them: nothing, a pilot flame that grows, it lights, it burns, it goes out and its mouth cools down.
  // In pixels of the viewer. `wide`: least and most, `part` of the room over `less`; `free`: always left before its tip; `most`: its longest flame. `half`: half of what burns, and how much more for each pixel of flame. `lag`: seconds between one and the next.
  const JET = { cycle: { wait: 1.35, warn: 1.05, light: .28, burn: 1.47, out: .46, cool: .79 }, period: 5.4, wide: [72, 142], part: .239, less: 100, free: 135, most: 623, half: [9, .048], lag: 1.41, room: 250 };
  // The saws of the ice (rules/lane-jets.js), on their support, half in the ground. `r`: their radius; `base`: the width of the support for each pixel of it; `sunk`: how much over the ground their middle is; `turn`: how fast they turn. `least`: units left over them.
  const SAW = { r: 104, base: 2.64, sunk: 46, turn: 1.64, least: 165, hurt: .9 };
  // The hook of the scrapyard, in the pixels of its author (gancho.js), drawn at `k` units for each. It aims, locks, is shot in a straight line and, if it catches the ship, takes it to the wall it came from.
  // The blow does nothing. While it holds, the ship goes at `slow` of its speed and is dragged at `pull` units a second, more with each second (`more`, up to `most`); pushing against it leaves only `grip`, and after `free` seconds of that it lets go.
  const CLAW = {
    k: .31, base: 92, link: 39, head: 211, palm: 150, rest: [1, 0], // links that hang from it while it waits: from the ceiling, and from the floor
    near: [-50, 215], turn: .95, aim: .85, lock: .3, v: 470, reach: 350, wait: 2.3, back: 230, r: [25, 19],
    slow: .34, pull: 58, more: 46, most: 175, grip: 56, free: 1.3, spare: 1.4,
  };
  // The magnet: `cycle` seconds; it waits, comes down, holds and goes up, as in the viewer. `free`: units always left under it. Half its width, its height and half that of its cable, in units.
  const MAGNET = { cycle: 6, down: [1.6, 2.8], up: [3.6, 5.4], low: 235, free: 118, half: 43, high: 50, cable: 6, light: [.55, 3.8] };

  // The stage of the flesh as its author left it (scripts/gullet.py): do not edit. In the pixels of his viewer, 1920 × 960 for each stretch.
  //   `pieces`: size, where each one is held (`at`, in parts of it) and its outline: `out`, how far it comes out at each of 96 columns, and `from`, down to where it has no hole there; `rows`, for what hangs, where each of 64 rows begins and ends; `bits`, 48 × 48. `orbits`: the three holes where its eyes go.
  //   `joints`: what hides where two stretches meet, once at each. `sections`: `n` piece, `s` 0 ceiling, 1 floor, 2 in the middle, `x`, `y`, `w`, `layer` 1 (behind) to 4, `tilt` in degrees, `way`: it sways or beats. `eyes`: on which piece (`of`).
  //   `skins`: the four kinds of eyelids and their opening. `arena`: the heart, what holds it and the outlines of its keeper, 48 × 48.
  const GULLET = {
    far: ["ciudad","bosque","pozo"], order: ["01","04","07","02","08","05","03","06","10"],
    pieces: {
      alveolos: {"w":607,"h":600,"at":[0.5,1],"out":"AAAKCw0PEXOxvcTJz9LW2t3f4uPm5+nr7O3u8PDx8fLy8vLy8vHx8PDu7ezs7vH09fb3+fn5+fn59/b29fLx7uvn3s/Mx8bExMTDwsLBv727urm2tLGtqKOclAsKCQAA","from":"AAAHBwcHB2ehmZOOjFVUUU07ODY1NAYGBgcGBgYGBgYGBgYGBgYGBwcHBwcHBgYGBgYGBgYGBjAvBgYGBgYHBwcH1wYGBgYHBlpbXSwtW19gYmNmaGttcnmDjQcHBwAA"},
      arterias: {"w":1254,"h":308,"at":[0.5,1],"out":"DBkmME5zgISKjMO8vtTe5uvu8PDw8O7r7vDw6+Ha2trU0tTSzci+rKWgmJSUlpaWkY6MhH12c3NsZGJfXFxiZGlpZmRcWFVORkRGSEhIRD46NDQ0Mi0oIyAeICAcFBIM","from":"BwcHBwcHBwcHB6wHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcK"},
      bulbo: {"w":610,"h":601,"at":[0.5,1],"out":"AAAKDQ8RERITFhodISQlJSYoKi0wTE9UWWNhgH7S19rd4ubo6+3w8vT19/f5+fr6+vr6+vn59/b19PLw7uvn49/adXl8WVlTS0dEQT48OzgyKiUgHRwbGhgWExEPDQoA","from":"AAAHBwcHBwYGBgYGBgYGBwcHBwYGSAYGBgZLfHfNyLu6t7Oppa8GmQZ5BgUFBQUGBgYGBgYGoFCAf6eus7e6vL3JRkR3PjkHBgYGBjEtBQYGBgYGBgYGBwcHBwcHBwcA"},
      capullo: {"w":324,"h":1023,"at":[0.5,0],"rows":"S7NZrGCpZadnsGe3ZcZlzWWlWaJgolKiRKI7njiZY5ljmWCXYItgj16XV5lVqVWeV55cok6lValXulC+Md8t4irkKuIt5BDrEO4T9xj1HPAQ7hrwIfIM7hDkH90t2y/NL9svyku+S7xOvD28PbxSvHqsbKxSrFKsf65/hH2G/wA="},
      colmillos: {"w":1254,"h":267,"at":[0.5,1],"out":"ABEXHTRIX9Hf6O7x9PT08e7o5d3X1M7GwLq3t7evo5uVko+VmJubm5WPioqEh4qSmJuenp6em5iYkoyEgXtqXFNQU1ZWUEpISlBWVlZZWVlWTUg/OTYuIiAgGhcXFBEA","from":"AAgICDBEW87U1tzc3NnWzsW0CAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA"},
      costillas: {"w":618,"h":609,"at":[0.5,1],"out":"AAALj5ScorG1t7u/wcXIy87T2dze4eLj5ufq7e/w8PHy8vT19fb39/f5+fn5+fn5+fn5+ff39vX19PLwr7CwsK+vr62skpOTk5OSkpB7fHx8fHx7aGpra2trFBAOAAAA","from":"AAAIiHZaV01LSEJGRUEmBwcGp6yBp6i3vcLGys7QxdDW2drd4OPk5ejp6uzt7u7v7/Hx8fHx8fHv7+/up6ipqaqqqqqpioyNjY+Pj49zdnd4eXl5YWRlZ2hoCAgIAAAA"},
      cresta: {"w":766,"h":390,"at":[0.5,1],"out":"AA4SEhYYGx8hIyMjISEhJSUpLS01MUdJSUlJR0NBXF5gYGBgXmhoZmJidnRuaGh2cmyAfJmdn6Gjo6Ojr7GytLTExsje3uDg4O/z9ff5+ff39fHt6+/r6/Pv8fXx8fMA","from":"AAMBAQEBAQEBAQEBAQEBAQEBAQEBAUJCQj4BAQEBWFhaWAEBAWYBAQEBcQEBAQEBAQF5AZeZmpqamQEBrK6srAHAwsLZ2dnX1e3t7+/t6+cBAQEBAQEBAQEBAQEBAekA"},
      espina: {"w":888,"h":299,"at":[0.5,1],"out":"AAgKCg0PEhUVFRcaGhwkJCEsKSkxLj4+OzlLTVBNS1pdXVpYamxqZ3l5doaGlZibm5itra2/wcHT2Nvb2+3y9ff39fLt6OPq5ePg29PGt46BalJGOzYxLCQcFRINCggA","from":"AAUFBQUCAgICAgICAgICAgICAgICAjgCAgJISAICAldVAgICZ2ECAnNuAoB7kpKQAgKnpAK5ubbQ09DOyOrs7OrlAgICAgICAgICAgICAgICAgICAgICAgICAgIFBQUA"},
      espolon: {"w":422,"h":990,"at":[0.5,0],"rows":"YLRmrmmpaadpp2fLZ75Mty+yLbIsyyzAMb01vTbENdIt1CTaLeYz7zPzM88xyzHJMcsxzzPaNtpp0WnLZ8lnyWfIachpxmbGZMZixGDEYMRgxG3EbcZgo2uhaaBmnmKeXp5dnleeU3hQcEppR2JBWzxTNkwvQyg6ITEZJg8Y/wA="},
      glandulas: {"w":2172,"h":249,"at":[0.5,0],"out":"JURHYnWTh5eKgWx1jYF4dXiQoLXLuKyakIqKl6OvuK+go5OQkId7e5qdr8jCrLWsqaOdo4eTkIRvX3WKh4qBeFNfX3KEh42sxbKdkJOTo6OXo6CBdXt1YlNcbHJfUz0l","from":"AwMDAwMDAwMDAwMDAwMDAwMDAwOlA6gDigMDAwMDAwMDAwMDhwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwOoAwMDAwMDmQMDAwMDAwMDAwMDAwMDAwMD"},
      haz: {"w":882,"h":278,"at":[0.5,1],"out":"AAgLDg4RExYcHh4eHiEkJywyOkNFS0tOTlBWWWFsdH2ChYiIjZaboaSxvMLFyMrKyNDb4+nu7vH09PHx7Onj3t7b08jCvLesnoJ6dG9nWUtDPTcyKiQeGRYTEQ4LCwgA","from":"AAUFBQUFAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgUFBQUA"},
      intestino: {"w":383,"h":1004,"at":[0.5,0],"rows":"SLBMrk6sTqxOrE6sTqxMrki4KMYc0hbWEtoQ5hLqFuwS6grkBOYC6gLuBvQO9hb2FvYS9g72DPYM9g70EvIW8hjwGO4Y7BTqEuYS5BTkGOAe2irSLs4uyi7KLspGzEikQqBCoEKcQpZYkEKQQopchFaCVIRYbmJubG5sbmpw/wA="},
      laguna: {"w":766,"h":363,"at":[0.5,1],"out":"AOTq7PDy9PT09PT08vDy8vLw7uzo5N/h5Obo6uzu7vDw8vL09MzP0cTExsbGxsbGxMLAvryYmpygoqSmqamriX6BgXh6fH6Bg4WFhYVydHR2dnZ2dnRbXV1dYWFZVlAA","from":"AAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBATf4+Xn6ezu8PDy8sjMzgQEBATBwcHBv7+9u7kEBASVm6CipKaoBAQEBAQEBAR8foCCgoIEBG9xc3Nzc3EEBAQEBAQEBAQA"},
      membrana: {"w":1254,"h":210,"at":[0.5,1],"out":"DxIaHSEoN0JMV2Jth5Jqam14g7a6vcHBvb3B0MjX1+bQ0+LMxb2yr6ikoJ2dnZ2olYqDfHhtamZqbXF8ipWdoJ2ZnZ2ZmZ2knZmOgG1iV1BMTFBQX0k+LyghHRoaGhIP","from":"CgoKCgoKCgoKCgoKCooKCgpmbaN7fwcHCgoKCgoKCpWZkXgKCrKugwoKCgoKXgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCnBwYgppWwoKCgoKCgoKCgoKCgoKCgoKCgoK"},
      paladar: {"w":2172,"h":239,"at":[0.5,0],"out":"KkdafnSoiJF3Z3SEdGR0jouYsp6Efn6OiNWrq6Gri4GBhKWLpY6Lm5SIiKGbspSl0uLSyL7v28KUq5GllKGImKuBhIiRpcjbmIR+dHdxi5GRa2FhZ2eBpZF+a15hUT0q","from":"AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA9UDAwPeAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMD"},
      pliegue: {"w":765,"h":390,"at":[0.5,1],"out":"AIud1N7k5+vt8fHz8/Pz8/Pz8/Hx7+/r6ebi3NbY2NbU0s7KyMjGwsC8tq+joaGhoZ+dmZWVlZORj4uFfnJsaGZmZmRiYF5cWlZSUlJQTEdDPz07NzMtLSsnJSMjIR8O","from":"AIl7sAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQED"},
      puente: {"w":766,"h":363,"at":[0.5,1],"out":"DVlZXYmYpK+5wMbM0+Hm5ujs8PT3+fv54ers7Ozs6ujm5ubm5ujq6uzu8PDw8vL09/f5+fn5+ff39PLw7Ojm5uTh393d3d3d29vZ19HKxsC5r6minJiUkY+LiYN6cmse","from":"CD0EBAQEBAQEj5WVBLW5vcMEBATbBO7yBATQBATZ290EBFRSXF5eZ2ttZ1prc3h4gISGi42Rk5OXm5mZl4+TkY+LhHp2iH6AfnNza15QP0FQQUlFPQQEBAQEBAQEBAQb"},
      sacro: {"w":884,"h":304,"at":[0.5,1],"out":"AAoNEhccJj1JUYGxu8rZ4ebr7fDy8vLy8PDt6+jm5uHKysfHx7a4u73AwMLCwsC9p6ekop+dmpWQi21vcnJycm9vWFhWU0RCQkRERERCMjAtLS0tLSscGRcUEhIPDwoA","from":"AAcHBwcFBQU/BQUFBQUFBQUFBQUFBQUFBQUFBQUF4N4FBQXCxAUFsLW4ur29vbq6n5+cnJqXlI+KiAUFZ2psbGxqBQUFBQUFBQUFBQU/BQUFBQUFBQUFBQUFBwcHBwcA"},
      tabique: {"w":653,"h":320,"at":[0.5,0.5],"bits":"AAAAAAAAAAAAAAAAAAAAADgAAAAAAAwAAAAABg4AAAAAA4cAAAAAAcMAAAAACcOgAAAAD/uQAAAAL/+YAAAAP/+YAAAAv//IAAAH///IAAAN///4AAAJ///8ABgP///8AP/////8Pw/////8H//////8D//////8A//////8Af/////8AH/////8AC/////8AAf9///8AAP4///8AAPwv//8AAGwP//8AACwN//8AACAYP/8AABAYH/8AAAAIH/8AAAAIH/8AAAAAH/wAAAAAH/wAAAAAB/wAAAAAA/oAAAAAC/gAAAAACvwAAAAAAfAAAAAAB3AAAAAAAvAAAAAAAGAAAAAAAGAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAA"},
      tendon: {"w":888,"h":292,"at":[0.5,1],"out":"AAsQEBASFRgdICIlJSclJSUlJSotMjc8P0RHSkpMSkpMT1FUV1xkaXF5gYaLkZabnqCmq7C1uL3AxcrQ1djd3+Ll5+fq7e/v7/Ly7+/t6uVfWU9CNy0nJR0YEhAQDQsA","from":"AAcHBwcHBwUFBQUFBQUFBQUFBQUFBQUFBQU/QQUFBQUFBQUFBQUFBQUFBX6DBQUFBZMFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBcLP1Nrc398FBQUFBQUFBQUFBQcHBwcA"},
      triada: {"w":1610,"h":977,"at":[0.5,1],"out":"ABFvdXp+gHN2gYyDiYWHipWZm52Jgn/Bw8bP1dzgv9HN3dfY3+bs8fX3+eng3t7h5unr3uDk5dvg9u/O0MHCxOnl4NmssLCzuH2RmIqJjoqIh4aHgpOQjHBwc4F9dBIA","from":"AA5sbm9wfmdtfVdWeHx/f39/mZxOS1W9wL29ubTboczH1dDQ0YBm5fD098nMzc/Pz+XqzMjg5LyteuF8yXi2uObhwsGloaerrkyLcnp9f39/fnuFVJCDiGdqa29vbAoA","orbits":[[266,564,76],[800,331,151],[1337,562,76]]},
      ventriculo: {"w":1059,"h":993,"at":[0.5,1],"out":"AAoLDA8SEhQVF7rIz9XZ3uLl6Ort7/Dz9PX39/j5+vr6+/v8/Pv7+vn49vPx7urk5ujq7O3w8vT29/j5+vr6+vr6+vn49/b08/Hv7evo5uLe2tXRy8GyFRQTEhEODAsA","from":"AAkJCQkKCgoKCqeQgmtxWlhLU7jAxcrN0NPU1tbX1tbU0gMDAwMDBAQFBQUEAwMEBQUEBAMDAwMD0dPT1dXW1tXV09PRz8zJw70FBQZSV1pbcWl6f4ShCQoKCQkICAkA"},
      vertebras: {"w":2172,"h":212,"at":[0.5,0],"out":"NzdieJl8laTMspWVioN8iqCVjoOHnavBstDp0LKgjpJ4amZfZoCyqKDByLa609fFtqS6r46KfHiOmaC2sqiknbrXspnBxcG9nXyDg2pmioernZ2oxcWrqIN8h2JmUDco","from":"AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDjgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMD"},
      vesicula: {"w":421,"h":1019,"at":[0.5,0],"rows":"WbVdsl6wXq5erl6uXa5brlmwV7RTt1C9Tr5JwkPIPM0z0i/YKt8h5RvoFO8Q8w/3EPkP+gv6B/kH9wv5DfoN+gv6CfkJ+Qv3EPUU8RnuH+gq3C/UM888yz7IR8JJuUmuYKtJq0epdpVik2KpYqt7j3uEfY99j3+BfYF9gXuD/wA="},
    },
    skins: {
      abierto: {"w":621,"h":613,"at":[0.4895,0.5237],"r":156,"turn":0,"opening":[[0.9728,0],[0.9435,0.0992],[0.9029,0.1919],[0.8627,0.2803],[0.8125,0.3618],[0.7592,0.4383],[0.7027,0.5105],[0.6431,0.5791],[0.5758,0.6395],[0.504,0.6936],[0.4231,0.7328],[0.3429,0.7701],[0.2585,0.7956],[0.1719,0.8089],[0.0858,0.816],[0,0.8349],[-0.0903,0.8591],[-0.1826,0.859],[-0.2778,0.855],[-0.3709,0.833],[-0.4559,0.7897],[-0.5313,0.7312],[-0.6069,0.6741],[-0.6836,0.6155],[-0.7494,0.5445],[-0.8022,0.4631],[-0.8521,0.3794],[-0.8992,0.2922],[-0.939,0.1996],[-0.9738,0.1024],[-0.9888,0],[-0.9834,-0.1034],[-0.9625,-0.2046],[-0.9312,-0.3026],[-0.893,-0.3976],[-0.8397,-0.4848],[-0.7753,-0.5633],[-0.6991,-0.6295],[-0.6037,-0.6705],[-0.4926,-0.6781],[-0.4095,-0.7092],[-0.335,-0.7525],[-0.2526,-0.7773],[-0.1669,-0.7853],[-0.0826,-0.7857],[0,-0.7853],[0.0814,-0.7746],[0.1643,-0.7728],[0.2506,-0.7712],[0.3455,-0.7759],[0.4479,-0.7758],[0.5454,-0.7507],[0.6391,-0.7098],[0.7181,-0.6466],[0.7909,-0.5746],[0.8577,-0.4952],[0.9092,-0.4048],[0.9739,-0.3164],[0.9891,-0.2102],[0.9913,-0.1042]]},
      oblicuo: {"w":627,"h":610,"at":[0.445,0.518],"r":174,"turn":32,"opening":[[0.6351,0],[0.6702,0.0704],[0.7224,0.1535],[0.8267,0.2686],[0.9162,0.4079],[0.922,0.5323],[0.8346,0.6064],[0.6577,0.5922],[0.5192,0.5766],[0.4147,0.5707],[0.3233,0.5599],[0.2443,0.5487],[0.1767,0.5439],[0.115,0.5411],[0.0553,0.5258],[0,0.5129],[-0.0517,0.4915],[-0.1013,0.4764],[-0.1478,0.455],[-0.1923,0.4318],[-0.2356,0.4081],[-0.2762,0.3801],[-0.3182,0.3534],[-0.3566,0.3211],[-0.401,0.2914],[-0.4442,0.2565],[-0.4909,0.2186],[-0.5425,0.1763],[-0.6001,0.1276],[-0.6587,0.0692],[-0.7227,0],[-0.7816,-0.0822],[-0.825,-0.1754],[-0.8609,-0.2797],[-0.886,-0.3945],[-0.917,-0.5295],[-0.8497,-0.6173],[-0.6663,-0.5999],[-0.4865,-0.5403],[-0.3513,-0.4836],[-0.2601,-0.4504],[-0.1893,-0.4253],[-0.1296,-0.399],[-0.081,-0.3809],[-0.0383,-0.3644],[0,-0.3491],[0.0353,-0.3358],[0.0687,-0.3232],[0.1012,-0.3116],[0.1321,-0.2966],[0.1631,-0.2825],[0.1959,-0.2697],[0.2298,-0.2552],[0.2637,-0.2375],[0.3034,-0.2204],[0.3459,-0.1997],[0.3925,-0.1747],[0.4468,-0.1452],[0.5087,-0.1081],[0.5844,-0.0614]]},
      oseo: {"w":622,"h":595,"at":[0.545,0.5966],"r":157,"turn":24,"opening":[[0.7803,0],[0.8599,0.0904],[0.919,0.1953],[0.9374,0.3046],[0.899,0.4003],[0.7847,0.453],[0.6312,0.4586],[0.529,0.4763],[0.4464,0.4958],[0.3716,0.5114],[0.2978,0.5158],[0.2312,0.5193],[0.1688,0.5194],[0.1089,0.5124],[0.0538,0.5115],[0,0.5064],[-0.0524,0.4988],[-0.1026,0.4828],[-0.1525,0.4695],[-0.1995,0.448],[-0.2468,0.4275],[-0.292,0.4019],[-0.3356,0.3728],[-0.381,0.3431],[-0.4277,0.3107],[-0.4785,0.2763],[-0.531,0.2364],[-0.5831,0.1894],[-0.6355,0.1351],[-0.6905,0.0726],[-0.7357,0],[-0.7807,-0.0821],[-0.8302,-0.1765],[-0.8768,-0.2849],[-0.9528,-0.4242],[-0.8908,-0.5143],[-0.7253,-0.5269],[-0.5775,-0.52],[-0.4603,-0.5112],[-0.3669,-0.505],[-0.2882,-0.4992],[-0.217,-0.4873],[-0.156,-0.4801],[-0.1006,-0.4735],[-0.0483,-0.4593],[0,-0.4443],[0.0454,-0.4323],[0.0887,-0.4174],[0.1314,-0.4044],[0.1723,-0.3869],[0.2102,-0.3641],[0.2471,-0.3401],[0.2887,-0.3207],[0.3302,-0.2973],[0.3787,-0.2752],[0.433,-0.25],[0.4917,-0.2189],[0.5497,-0.1786],[0.6199,-0.1318],[0.7015,-0.0737]]},
      rasgado: {"w":626,"h":591,"at":[0.4904,0.4958],"r":218,"turn":-17,"opening":[[0.6594,0],[0.471,0.0495],[0.3657,0.0777],[0.2923,0.095],[0.241,0.1073],[0.1957,0.113],[0.1651,0.12],[0.1406,0.1266],[0.1205,0.1338],[0.1004,0.1382],[0.0826,0.143],[0.0658,0.1477],[0.0496,0.1527],[0.0339,0.1593],[0.017,0.162],[0,0.1674],[-0.018,0.1711],[-0.0384,0.1806],[-0.0613,0.1887],[-0.0877,0.197],[-0.1233,0.2135],[-0.1712,0.2357],[-0.2325,0.2582],[-0.3111,0.2801],[-0.4073,0.2959],[-0.5115,0.2953],[-0.6852,0.3051],[-1.0001,0.325],[-0.756,0.1607],[-0.3136,0.033],[-0.2328,0],[-0.1905,-0.02],[-0.1627,-0.0346],[-0.1407,-0.0457],[-0.1268,-0.0564],[-0.1102,-0.0636],[-0.0974,-0.0708],[-0.0861,-0.0775],[-0.0752,-0.0835],[-0.0634,-0.0872],[-0.0539,-0.0934],[-0.0438,-0.0985],[-0.0347,-0.1069],[-0.0241,-0.1133],[-0.0122,-0.1163],[0,-0.1216],[0.0135,-0.1289],[0.0293,-0.138],[0.0471,-0.1451],[0.0681,-0.153],[0.0952,-0.1649],[0.1294,-0.1781],[0.1773,-0.1969],[0.248,-0.2233],[0.3526,-0.2561],[0.5164,-0.2982],[0.7585,-0.3377],[0.962,-0.3126],[0.9243,-0.1965],[0.8508,-0.0894]]},
    },
    joints: [{"n":"vertebras","s":0,"x":-40,"y":-6,"w":1110,"layer":4},{"n":"membrana","s":1,"x":-140,"y":987,"w":1010,"layer":4}],
    sections: {
      '01': { items: [
        {"n":"paladar","s":0,"x":970,"y":-9,"w":1816,"layer":3},
        {"n":"colmillos","s":1,"x":572,"y":982,"w":1060,"layer":3},
        {"n":"membrana","s":1,"x":1275,"y":982,"w":1120,"layer":3},
        {"n":"arterias","s":1,"x":1552,"y":982,"w":645,"layer":1},
        {"n":"capullo","s":0,"x":590,"y":26,"w":69,"layer":2,"tilt":-4,"way":"sway","phase":0.6},
        {"n":"vesicula","s":0,"x":393,"y":46,"w":74,"layer":2,"tilt":6,"way":"sway","phase":2.4},
        {"n":"intestino","s":0,"x":1560,"y":5,"w":104,"layer":2,"tilt":2,"way":"sway","phase":1},
        {"n":"costillas","s":1,"x":244,"y":971,"w":326,"layer":1},
        {"n":"alveolos","s":1,"x":1751.6,"y":951,"w":244,"layer":2,"way":"beat","phase":1},
        {"n":"pliegue","s":1,"x":1250,"y":978,"w":921,"layer":2},
        {"n":"haz","s":1,"x":693,"y":971,"w":1020,"layer":1},
      ], eyes: [{"of":9,"skin":"abierto","u":0.375,"v":0.506,"w":148,"roll":-12,"phase":1}] },
      '04': { items: [
        {"n":"glandulas","s":0,"x":970,"y":-9,"w":1816,"layer":3},
        {"n":"arterias","s":1,"x":653,"y":982,"w":1075,"layer":3},
        {"n":"membrana","s":1,"x":1416,"y":982,"w":866,"layer":3},
        {"n":"intestino","s":0,"x":750,"y":6,"w":154,"layer":2,"tilt":-9,"way":"sway","phase":0.3},
        {"n":"capullo","s":0,"x":1375,"y":48,"w":153,"layer":2,"tilt":-8,"way":"sway","phase":4},
        {"n":"vesicula","s":0,"x":1188,"y":29,"w":229,"layer":2,"tilt":-4,"way":"sway","phase":3},
        {"n":"espolon","s":0,"x":1668,"y":10,"w":166,"layer":2,"tilt":10},
        {"n":"espolon","s":0,"x":988,"y":25,"w":196,"layer":2,"tilt":-6},
        {"n":"bulbo","s":1,"x":367,"y":922,"w":385,"layer":3,"way":"beat","phase":0.78},
        {"n":"paladar","s":0,"x":1223,"y":-9,"w":1310,"layer":4},
      ], eyes: [] },
      '07': { items: [
        {"n":"vertebras","s":0,"x":950,"y":-9,"w":1816,"layer":3},
        {"n":"membrana","s":1,"x":647,"y":982,"w":1210,"layer":3},
        {"n":"colmillos","s":1,"x":1278,"y":982,"w":1200,"layer":3},
        {"n":"arterias","s":1,"x":880,"y":982,"w":990,"layer":1},
        {"n":"costillas","s":1,"x":550,"y":940,"w":535,"layer":2},
        {"n":"alveolos","s":1,"x":443,"y":965,"w":249,"layer":2,"way":"beat","phase":0},
        {"n":"intestino","s":0,"x":1210,"y":15,"w":181,"layer":2,"tilt":-5,"way":"sway","phase":0},
        {"n":"espolon","s":0,"x":1516,"y":6,"w":235,"layer":2,"tilt":5},
        {"n":"capullo","s":0,"x":1637,"y":26,"w":141,"layer":2,"tilt":7,"way":"sway","phase":1},
        {"n":"sacro","s":1,"x":687,"y":961,"w":1120,"layer":2},
        {"n":"arterias","s":1,"x":377,"y":970,"w":555,"layer":3},
      ], eyes: [{"of":6,"skin":"oblicuo","u":0.58,"v":0.472,"w":91,"roll":-8,"phase":3}] },
      '02': { items: [
        {"n":"glandulas","s":0,"x":986,"y":-9,"w":1760,"layer":3},
        {"n":"membrana","s":1,"x":575,"y":982,"w":1066,"layer":3},
        {"n":"arterias","s":1,"x":1328,"y":982,"w":1100,"layer":3},
        {"n":"vesicula","s":0,"x":292,"y":12,"w":143,"layer":2,"tilt":-7,"way":"sway","phase":1},
        {"n":"capullo","s":0,"x":468,"y":4,"w":91,"layer":2,"tilt":5,"way":"sway","phase":2},
        {"n":"vesicula","s":0,"x":616,"y":28,"w":68,"layer":2,"tilt":2,"way":"sway","phase":3},
        {"n":"capullo","s":0,"x":901,"y":47,"w":63,"layer":2,"tilt":4,"way":"sway","phase":1},
        {"n":"vesicula","s":0,"x":1652,"y":2,"w":119,"layer":2,"tilt":1,"way":"sway","phase":5},
        {"n":"alveolos","s":1,"x":566,"y":955,"w":332,"layer":2,"way":"beat","phase":1.8},
        {"n":"bulbo","s":1,"x":1416,"y":930,"w":318,"layer":3,"way":"beat","phase":0.43},
        {"n":"puente","s":1,"x":899,"y":965,"w":750,"layer":1},
      ], eyes: [] },
      '08': { items: [
        {"n":"paladar","s":0,"x":904,"y":-9,"w":1700,"layer":3},
        {"n":"arterias","s":1,"x":656,"y":982,"w":1038,"layer":3},
        {"n":"membrana","s":1,"x":1265,"y":982,"w":1226,"layer":3},
        {"n":"espolon","s":0,"x":737,"y":9,"w":192,"layer":2,"tilt":5},
        {"n":"espolon","s":0,"x":553,"y":6,"w":138,"layer":2,"tilt":4},
        {"n":"intestino","s":0,"x":952,"y":-2,"w":118,"layer":2,"tilt":5,"way":"sway","phase":3},
        {"n":"espolon","s":0,"x":1387,"y":3,"w":121,"layer":2,"tilt":-7},
        {"n":"costillas","s":1,"x":1382,"y":966,"w":539,"layer":2},
        {"n":"costillas","s":1,"x":342,"y":984,"w":354,"layer":2},
        {"n":"haz","s":1,"x":1304,"y":978,"w":939,"layer":1},
        {"n":"alveolos","s":1,"x":924,"y":951,"w":248,"layer":2,"way":"beat","phase":3},
      ], eyes: [{"of":1,"skin":"oseo","u":0.305,"v":0.57,"w":115,"roll":5,"phase":4}] },
      '05': { items: [
        {"n":"vertebras","s":0,"x":889,"y":-9,"w":1500,"layer":3},
        {"n":"membrana","s":1,"x":558,"y":982,"w":1009,"layer":3},
        {"n":"membrana","s":1,"x":1469,"y":982,"w":818,"layer":3},
        {"n":"capullo","s":0,"x":333,"y":13,"w":91,"layer":2,"tilt":7,"way":"sway","phase":3},
        {"n":"vesicula","s":0,"x":1642,"y":2,"w":96,"layer":2,"way":"sway","phase":2},
        {"n":"alveolos","s":1,"x":444,"y":975,"w":254,"layer":2,"way":"beat","phase":1},
        {"n":"costillas","s":1,"x":1708,"y":971,"w":289,"layer":2},
        {"n":"tabique","s":2,"x":1033,"y":474,"w":546,"layer":2},
        {"n":"arterias","s":1,"x":1136,"y":1007,"w":705,"layer":1},
      ], eyes: [] },
      '03': { items: [
        {"n":"paladar","s":0,"x":1068,"y":-9,"w":1620,"layer":3},
        {"n":"colmillos","s":1,"x":1195,"y":982,"w":1250,"layer":3},
        {"n":"arterias","s":1,"x":634.5,"y":982,"w":1185,"layer":3},
        {"n":"membrana","s":1,"x":1244,"y":982,"w":1267,"layer":4},
        {"n":"costillas","s":1,"x":1661,"y":973,"w":326,"layer":2},
        {"n":"triada","s":1,"x":1222,"y":935,"w":985,"layer":3},
        {"n":"alveolos","s":1,"x":530,"y":952,"w":280,"layer":2,"way":"beat","phase":2},
        {"n":"capullo","s":0,"x":1634,"y":15,"w":99,"layer":2,"tilt":5,"way":"sway","phase":1},
        {"n":"espina","s":1,"x":652,"y":973,"w":1137,"layer":2},
        {"n":"haz","s":1,"x":1267,"y":971,"w":1014,"layer":1},
      ], eyes: [] },
      '06': { items: [
        {"n":"glandulas","s":0,"x":918,"y":-9,"w":1710,"layer":3},
        {"n":"membrana","s":1,"x":514.5,"y":982,"w":945,"layer":3},
        {"n":"arterias","s":1,"x":1535.5,"y":982,"w":685,"layer":3},
        {"n":"capullo","s":0,"x":365,"y":21,"w":111,"layer":2,"tilt":3,"way":"sway","phase":1},
        {"n":"intestino","s":0,"x":589,"y":2,"w":188,"layer":2,"tilt":-4,"way":"sway","phase":2},
        {"n":"espolon","s":0,"x":859,"y":4,"w":143,"layer":2,"tilt":1},
        {"n":"capullo","s":0,"x":1700,"y":32,"w":63,"layer":2,"tilt":-7,"way":"sway","phase":5},
        {"n":"alveolos","s":1,"x":1332,"y":963,"w":528,"layer":2,"way":"beat","phase":2},
        {"n":"costillas","s":1,"x":1584,"y":963,"w":365,"layer":2},
        {"n":"sacro","s":1,"x":1348,"y":972,"w":1015,"layer":3},
        {"n":"espina","s":1,"x":674,"y":971,"w":920,"layer":4},
      ], eyes: [{"of":9,"skin":"rasgado","u":0.302,"v":0.442,"w":184,"roll":9,"phase":0}] },
      '10': { items: [
        {"n":"vertebras","s":0,"x":950,"y":-9,"w":1816,"layer":3},
        {"n":"membrana","s":1,"x":651,"y":982,"w":1107,"layer":3},
        {"n":"membrana","s":1,"x":1306,"y":982,"w":1144,"layer":3},
        {"n":"arterias","s":1,"x":414,"y":982,"w":701,"layer":1},
        {"n":"espolon","s":0,"x":348,"y":3,"w":141,"layer":2},
        {"n":"vesicula","s":0,"x":1673,"y":2,"w":53,"layer":2,"tilt":-2,"way":"sway","phase":0},
        {"n":"capullo","s":0,"x":1789,"y":19,"w":46,"layer":2,"tilt":4,"way":"sway","phase":3},
        {"n":"costillas","s":1,"x":312,"y":971,"w":359,"layer":2},
        {"n":"ventriculo","s":1,"x":1470,"y":947,"w":679,"layer":4,"way":"beat","phase":0},
        {"n":"costillas","s":1,"x":1685,"y":973,"w":329,"layer":1},
        {"n":"haz","s":1,"x":1318,"y":985,"w":1086,"layer":2},
        {"n":"tendon","s":1,"x":1020,"y":993,"w":783,"layer":3},
      ], eyes: [] },
      '09': { items: [
        {"n":"glandulas","s":0,"x":970,"y":-9,"w":1816,"layer":3},
        {"n":"arterias","s":1,"x":961,"y":982,"w":1115,"layer":3},
        {"n":"colmillos","s":1,"x":520,"y":982,"w":930,"layer":3},
        {"n":"membrana","s":1,"x":1344,"y":982,"w":1068,"layer":3},
        {"n":"espolon","s":0,"x":371,"y":4,"w":225,"layer":2,"tilt":-4},
        {"n":"intestino","s":0,"x":675,"y":1,"w":145,"layer":2,"tilt":-6,"way":"sway","phase":1},
        {"n":"vesicula","s":0,"x":917,"y":15,"w":125,"layer":2,"tilt":2,"way":"sway","phase":2},
        {"n":"alveolos","s":1,"x":1170,"y":919,"w":309,"layer":2,"way":"beat","phase":1},
        {"n":"pliegue","s":1,"x":1384,"y":977,"w":988,"layer":2},
        {"n":"tendon","s":1,"x":732,"y":972,"w":1040,"layer":4},
      ], eyes: [{"of":8,"skin":"abierto","u":0.391,"v":0.457,"w":141,"roll":8,"phase":2}] },
    },
    arena: { section: '10', heart: 8, links: [{"n":"aorta","to":[0.29,0.4],"from":[930,-96]},{"n":"vena","to":[0.56,0.36],"from":[1424,-96]},{"n":"aorta","to":[0.79,0.49],"from":[2016,255]}],
      guard: {"skull":"AAAAAAAAAAAAAD8AAAAAAPwAAAAAAfgAAAAAB/AAAAAA7+AAAAAP/+/gAAA////wAAB///94AAD////YAAH////sAAP////MAAP////sAAf////2AAf////+AB/////+AB/////8AD/////+AH/////+AH/////+AP/////+AP//////AP//////Af/////+Af/////8A//////8B//////8D//////8D//////8H//////8P//////sf//////of//////gf//////4f///f//4f//8P4/4f/+oHwfw/9soAABw/9gAAAAw/JgAAAAgfJgAAAAAXIAAAAAAGAAAAAAAGAAAAAAACAAAAAAACAAAAAAACAAAAAAAAAAAAAAA","jaw":"AAAAAAAAAAAAAABgAAAAAAHwAAAAAAH4AAAAAAP8AAAAAAP8AAAAAAP+AAAAAAP+AAAAAAP+AAAAAAP+CAAAAAf+CAAAAAf/GAAAAAf/EAAAAA//EQAAAA//EQAABB//MwAABD/+MwAAJH/+MwCAL//+MwGBL//+OyGpP//+PyGpP//8P2Ht///4P2nv///4P2v////4P2v////4f+v////wf//////wf//////wf//////wf//////gf//////Af/////+Af/////8A//////4A//////4Af/////wAf////4AAP//8+AAAP//4AAAAH//wAAAAH8fwAAAAD4PgAAAADwDAAAAABwAAAAAABwAAAAAAAwAAAAAAAAAAAAAA"} },
  };

  // The bones and the lumps of flesh that fall from the ceiling of The Gullet (scripts/scraps.py): do not edit. Where each one is in escombros.webp: [x, y, width, height].
  const SCRAPS = {bone: [[0, 0, 210, 127], [214, 0, 77, 210], [295, 0, 205, 210], [504, 0, 185, 190], [693, 0, 152, 210], [0, 214, 204, 209], [208, 214, 184, 111], [396, 214, 139, 210]], flesh: [[539, 214, 131, 210], [674, 214, 208, 210], [0, 428, 210, 152], [214, 428, 210, 155], [428, 428, 210, 103], [642, 428, 198, 170], [844, 428, 168, 210], [0, 642, 194, 188]]};

  // Written by scripts/rigs.py from the author's kit: size, pivot and points of each piece, in pixels of its picture. `k`: units for each of those pixels, at most.
  const RIG = {
    bastion: {"pieces":{"body":{"w":575,"h":623,"k":0.5,"at":[287.5,311.5],"socket":[290,415]},"door":{"w":203,"h":418,"k":0.5,"at":[101,412]},"port":{"w":304,"h":296,"k":0.2632,"at":[152,148]},"core":{"w":215,"h":217,"k":0.3041,"at":[107.5,108.5]},"weapon":{"w":281,"h":180,"k":0.3843,"at":[239,96],"tip":[4,92],"muzzles":[[18,56],[18,129]]},"truss":{"w":424,"h":161,"k":0.3538,"at":[212,80.5]}}},
    quebranta: {"pieces":{"factory":{"w":335,"h":324,"k":0.5,"at":[167.5,162]},"chunk":{"w":300,"h":296,"k":0.5,"at":[150,148]},"rock":{"w":317,"h":258,"k":0.5,"at":[158.5,129]},"core":{"w":217,"h":225,"k":0.2578,"at":[108.5,112.5]},"ore":{"w":152,"h":138,"k":0.2763,"at":[76,69]}}},
    sistole: {"pieces":{"skull":{"w":440,"h":333,"k":0.5,"at":[361,221],"crystal":[148,88],"crystalRadii":[59,20],"axis":-0.86},"jaw":{"w":436,"h":197,"k":0.5,"at":[397,55]},"upper":{"w":312,"h":141,"k":0.4167,"at":[253,78],"end":[58,78]}},"mouth":{"closed":[-0.01,0.004],"open":[0.17,-0.37],"scale":[1,0.885]}},
    vespera: {"pieces":{"wingL":{"w":316,"h":310,"k":0.5,"at":[292,210]},"wingR":{"w":312,"h":306,"k":0.5,"at":[24,210]},"thorax":{"w":128,"h":292,"k":0.5,"at":[64,146]},"prism":{"w":172,"h":249,"k":0.1767,"at":[86,124.5]},"core":{"w":231,"h":227,"k":0.2338,"at":[115.5,113.5]}}},
    boreal: {"pieces":{"crest":{"w":615,"h":621,"k":0.2512,"at":[274,352]},"mantle":{"w":578,"h":502,"k":0.2561,"at":[282,275]},"ice":{"w":177,"h":413,"k":0.2857,"at":[87,38]},"skull":{"w":459,"h":372,"k":0.5,"at":[371,247]},"ring":{"w":569,"h":361,"k":0.2074,"at":[268,190]},"spear":{"w":642,"h":300,"k":0.2212,"at":[87,166]},"jaw":{"w":446,"h":257,"k":0.5,"at":[406,63]},"core":{"w":240,"h":254,"k":0.1811,"at":[120,127]}},"mouth":{"closed":[-0.01,0],"open":[0.17,-0.37],"scale":[1,0.91]},"spine":{"pieces":["crest","mantle","crest","mantle","mantle","crest","mantle","mantle","ring","mantle","ring","ring","ring","ring"],"widths":[172,163,158,153,148,142,136,129,130,114,117,107,99,91],"tip":158,"head":242,"period":5.4,"amplitude":101,"wave":7.85},"mounts":[[493,79],[711,110],[929,58]]},
    caldera: {"pieces":{"skull":{"w":486,"h":396,"k":0.5,"at":[381,245]},"scale":{"w":324,"h":313,"k":0.4259,"at":[162,156.5]},"core":{"w":243,"h":245,"k":0.3184,"at":[121.5,122.5]},"jaw":{"w":455,"h":222,"k":0.5,"at":[420,65]}},"mouth":{"closed":[-0.01,0.03],"open":[0.17,-0.37],"scale":[1,0.906]}},
    dionea: {"pieces":{"bud":{"w":363,"h":323,"k":0.5,"at":[181.5,161.5]},"skull":{"w":422,"h":315,"k":0.5,"at":[340,219]},"core":{"w":245,"h":254,"k":0.2283,"at":[122.5,127]},"jaw":{"w":401,"h":195,"k":0.5,"at":[371,68]},"upper":{"w":364,"h":160,"k":0.3022,"at":[297,86],"end":[72,86]}},"mouth":{"closed":[-0.01,0.067],"open":[0.17,-0.37],"scale":[1,0.925]}},
    meridiano: {"pieces":{"body":{"w":606,"h":642,"k":0.5,"at":[303,321],"socket":[300,301],"mounts":[[300,121],[300,481]]},"port":{"w":321,"h":309,"k":0.324,"at":[160.5,154.5]},"lockL":{"w":153,"h":302,"k":0.2781,"at":[151,151]},"lockR":{"w":154,"h":302,"k":0.2781,"at":[2,151]},"core":{"w":252,"h":265,"k":0.2943,"at":[126,132.5]},"weapon":{"w":319,"h":265,"k":0.3699,"at":[294,127],"tip":[8,133]},"joint":{"w":230,"h":250,"k":0.232,"at":[115,125]},"upper":{"w":360,"h":193,"k":0.3,"at":[289,99],"end":[72,99]},"forearm":{"w":301,"h":145,"k":0.3056,"at":[253,75],"end":[24,75]}}},
    vespa: {"pieces":{"thorax":{"w":294,"h":356,"k":0.5,"at":[143,146],"neck":[33,157],"waist":[249,159],"wingHinge":[153,61]},"wing":{"w":375,"h":343,"k":0.5,"at":[25,320]},"skull":{"w":414,"h":327,"k":0.5,"at":[324,208]},"bee":{"w":372,"h":298,"k":0.2043,"at":[186,149]},"abdomen":{"w":359,"h":230,"k":0.5,"at":[15,109]},"core":{"w":218,"h":218,"k":0.5,"at":[109,109]},"jaw":{"w":371,"h":178,"k":0.5,"at":[334,53]}},"mouth":{"closed":[-0.01,0.027],"open":[0.17,-0.37],"scale":[1,0.92]}},
    fosa: {"pieces":{"shellL":{"w":187,"h":379,"k":0.1478,"at":[187,189]},"shellR":{"w":187,"h":379,"k":0.1478,"at":[0,189]},"tail":{"w":428,"h":365,"k":0.5,"at":[214,182.5]},"skull":{"w":433,"h":310,"k":0.5,"at":[343,213],"bulb":[29,110],"eye":[193,139]},"jaw":{"w":382,"h":222,"k":0.5,"at":[348,54]}},"mouth":{"closed":[-0.01,0.093],"open":[0.17,-0.37],"scale":[1,0.96]}},
    almirante: {"pieces":{"body":{"w":1484,"h":1060,"k":0.3261,"at":[742,521],"socket":[1018,642],"muzzles":[[152,471],[341,433],[529,394],[733,353]],"mounts":[[180,598],[871,870]]},"lockL":{"w":152,"h":306,"k":0.2745,"at":[150,153]},"lockR":{"w":152,"h":306,"k":0.2745,"at":[2,153]},"port":{"w":307,"h":289,"k":0.3388,"at":[153.5,144.5]},"weapon":{"w":324,"h":252,"k":0.3765,"at":[305,131],"tip":[5,131]},"joint":{"w":239,"h":244,"k":0.2705,"at":[119.5,122]},"core":{"w":229,"h":230,"k":0.3391,"at":[114.5,115]},"forearm":{"w":285,"h":148,"k":0.3719,"at":[241,80],"end":[24,86]},"upper":{"w":305,"h":142,"k":0.3672,"at":[251,80],"end":[56,80]}}},
  };

  // The stage of the flesh: «Garganta», the ten stretches of the author (gullet-map.js) put one after another (rules/gullet.js) and what moves on them (draw/gullet-show.js).
  const K$1 = 544 / 1920;
  const FLESH = {
    // The author asked for its pieces at half the size of his viewer, larger now and then: two of his screens fit in the height of the way. `hall`: the last stretch is one of those times, at the size of the viewer, as in his picture of the heart. `most`: no piece is drawn larger than this, or it would lose its detail.
    k: K$1, step: 1920, deep: 960, hall: K$1 * 2, most: 544 / 1152,
    room: 172, around: 92, // least height left between the floor and what hangs, and over and under what floats
    // Where a ship of the middle waits, and in front of a boss that has no heart: `low`, how far the floor and the ceiling come out, and what hangs; a piece that would be smaller than `least` of itself is not there. Those of `base` only sink.
    low: [58, 82], least: .34, base: ['colmillos', 'membrana', 'arterias', 'paladar', 'glandulas', 'vertebras'],
    // Under a mouth nothing hangs, its floor and its ceiling are `gums` times larger, as gums are, and nothing stands higher than this,
    bare: 78, gums: 1.6, holes: ['triada', 'bulbo', 'puente', 'costillas'], crest: 40, // nor any of those, that are open under their crest; `crest`: units under the ground that have to be whole for something to stand on it
    // Now and then, in this part of the stretches, one of these is larger, between these two times.
    large: { share: .42, by: [1.3, 1.66], of: ['bulbo', 'costillas', 'alveolos', 'triada', 'espolon', 'vesicula', 'intestino', 'capullo'], island: 1.5 },
    // How it sways, as in the viewer: degrees and pace of its two swings. `beat`: how much what beats grows; `pulse`: beats a second, in radians.
    sway: [[3.4, 1.41], [.7, 2.7]], beat: .027, pulse: 5.25,
  };
  // Systole, before its heart (rules/lane-systole.js), as in the viewer: where its neck is, in the pixels of that stretch, a little further to the right than there, for the ship needs room; `hold`: where its two chains end, and `links`: the pieces of each one (three there; one more here, so that none is drawn larger than it is); `maw`: units from the neck to its mouth.
  // `k`: units for each pixel of its pieces, never larger than they are. `fan`: the blood of each bite, as in its viewer of the bosses. `beat`: how fast its heart goes in each phase; `share`: the life where each one ends; `come`: seconds to come out; `pace`: that of the bosses of these stages, that here does not count.
  const KEEPER = { at: [1206, 439], hold: [[1368, -46], [1319, 1005]], links: 4, k: .5, fan: { n: 5, apart: .25, v: 187, r: 5 }, beat: [1, 1.25, 1.5], share: [.66, .33], come: 1.8, pace: .85 };
  // That heart once Systole has fallen, as the author asked: it goes on beating, and the ship leaves and spares it or shoots at it until the beast dies (rules/lane-heart.js). `life`: what it holds, in parts of what its keeper held. `rush`: how much faster it beats at its last. `die`: seconds that it takes to go,
  // with explosions as those of a boss (WRECK): `every`, from the first ones to the last, and their `size`. `to`: the stage behind the portal that opens where it was.
  // Each blow to it shakes the whole screen, `shake`, from the least one to the one that takes `hard` of its life, and makes `scraps` fall from the ceiling (rules/lane-scraps.js): `bits` small ones with each blow, or twice as many, and a large one, at least `every` seconds apart, that trembles `wait` seconds first. `r`, `bit`: their sizes; `g`, `top`: how they fall; `most`: how many there are at once.
  const HEART = { life: .15, rush: 1.2, die: 4.6, every: [.42, .09], size: [9, 26], to: 'craw', shake: [11, 19], hard: .05, scraps: { bits: 2, every: .34, wait: .5, r: [20, 35], bit: [6, 12], g: 560, top: 640, most: 48 } };
  // One boss in two places: what the second one is made of, and what beating it counts as.
  const TWIN = { ventricle: 'sistole', blockade: 'goliath' }; for (const [kind, of] of Object.entries(TWIN)) if (RIG[of]) RIG[kind] = RIG[of];

  // The stage of the sky city as its author left it (scripts/cenit.py): do not edit. In the pixels of his viewer, 1920 × 960 for each stretch.
  //   `pieces`: size; `bits`, 48 × 48, of what floats. `sections`: `n` piece, `s` 0 ceiling, 1 floor, 2 in the middle, `x`, `y`, `w`, `layer`. `out`: how far the ceiling and the floor come out at each of 480 columns, in fours of a pixel; `whole`: pixels from there on without a hole, up to 80.
  //   `skyline`: the towers behind, name, middle and height, that begin again every `every` pixels. `deck`: the walkway in front of all.
  const ZENITH = {
    far: ["bahia","transbordo","centro"], order: ["01","02","03","04","05","06","07","08","09","10","11","12"], deck: {"n":"anden","y":866,"w":960,"pace":1.16},
    skyline: {"every":11080,"towers":[["jardines",-127,620],["vector",919,451],["faro",1752,709],["plasma",2236,512],["jardines",2534,905],["vector",3380,1046],["faro",4195,642],["plasma",4496,856],["vector",5490,750],["faro",6120,958],["jardines",6902,745],["plasma",7314,1290],["vector",8394,808],["jardines",8749,551],["faro",9580,720],["plasma",10255,857]]},
    pieces: {
      'terminal': {"w":751,"h":254},
      'turbina': {"w":750,"h":277},
      'gemelas': {"w":751,"h":405},
      'hangar': {"w":752,"h":216},
      'hexagono': {"w":745,"h":479},
      'terrazas': {"w":739,"h":286},
      'fusion': {"w":743,"h":375},
      'escalinata': {"w":1511,"h":196},
      'bobina': {"w":730,"h":384},
      'mirador': {"w":739,"h":341},
      'estacion': {"w":738,"h":216,"bits":"AAAcGAAAAAAcPAAAAAA//gAAAB5//zwAAD////wAAD////wAAH////8AAP////8AAf////+AAf/////AA//////AB//////gD//////4H//////4P//////8P//////8f//////+f//////+f//////+////////////////////////f//////+f//////+f//////+f//////+f//////+f//////+f//////+////////////////////////////////f//////+f//////+f//////+P//////8H//////4D//////4D//////wB//////wA//////AAP////8AAHn//98AADB//w4AAAAH8AAAAAAH8AAAAAABwAAA"},
      'pasarela': {"w":2101,"h":127},
      'rampa': {"w":2112,"h":216},
      'voladizo': {"w":2102,"h":85},
      'paseo': {"w":1508,"h":140},
      'vector': {"w":343,"h":971},
      'jardines': {"w":265,"h":973},
      'plasma': {"w":240,"h":976},
      'faro': {"w":247,"h":971},
      'nervio': {"w":1459,"h":84},
      'autovia': {"w":1510,"h":168},
      'calzada': {"w":1418,"h":81},
      'pilon': {"w":731,"h":426},
      'tren': {"w":2103,"h":104},
      'taxi': {"w":744,"h":216},
      'coche': {"w":328,"h":93},
      'carga': {"w":415,"h":150},
      'bus': {"w":587,"h":152},
      'anden': {"w":1162,"h":125},
      'esclusa': {"w":189,"h":801},
      'torreon': {"w":60,"h":801},
      'ascensor': {"w":52,"h":40},
      'escalinata-1-4': {"w":2607,"h":196},
      'escalinata-1-6': {"w":2995,"h":196},
      'escalinata-2-3': {"w":2733,"h":196},
      'escalinata-3-4': {"w":3247,"h":196},
    },
    sections: {
      '01': { mood: 'bahia', out: ['AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA', 'GBgYGBgYGBgYGBgYGBodHR4eHh4cGxsaGxwcGBgYGBoaGhoaGhoaGhoaGhkYGBwcHBgYGBgYGB8hISEoKCgoIiwsLzAwMDE3Nzc3MzMzMzo7PD0+Pj4/P0BAQEFBQUFBQUFAQEBISEhHQkJERUZGRkZGRkVFRUZGR0hISEhISEdHRkZGRUREREREQ0NDQUE8QERERkZGRUZGRkVFRUVDQkJDQ0JCQkJANjY2NjY2NTQzMTExLCsrKigoJiAgHh4YGBkZGRkaGhobGxwcHB0dHR0dHR0dHh4eHx8gICEhISEhISEhISIiIiEiIiMjIyMjIyMjIyMjJigqOT4+P0BAP0BAPkFBRERub3BxcnN0dHV2dnZ2d3d4eHl6enp6enp7e3t7e3t7e3t8fX5/gIKDhIWGhoeIiIiIiIiIiIiIiYmKioqKioqKioqKioqKioqLi4uKioqKiYiIiIiHh4aGhoaFhIKBgH59fHp5eXl5eXl5eXl5eXl5eXl4eHh3dnV0bm1tbGxsbGtrampqamppaWhnZmRjYWBeIyMjIyMjIyMjIyMiIiIiIiEhISEhISEhISAgIB8fHx4eHR0dHR0dHR0cHBwbGxoaGRkZGRkYGBgYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQ', 'AAAAAAAAAAAAAAAACwACBg0LCwAABQcAGgAAAAAAABMVFRUVFRUVFRQTAAAAAAAAAAsAAAAAAAcPEjgAAAEAOwAOAB0fI1AAAgEAUFBQUAANFwAdICNQUFBQUFBQUFBQUFBQUFAAUAAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFASCgBQAAACAAAVE1AeABMDAAADEhVQExMSAAAAUBwbGAAVEgoAADYAHx0cABALADINBgAVFRYWFxgZGx0fICIkJScoKCgoKCgoLSstLzAyNDY3Nzc3Nzc3Nzw8Ozc6PT9AQEBAQEBAQEBAS1BQAAAAAAEVUFAXFAABABsIERokLTM4PUNGUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQEQsAUFBQUFBQUFBQUFBQUFBQUFBPQjYqHQ8AQEBAQEBAQEBAPz47OTk7PDc3Nzc3Nzc3NjQzMS8uLy0rKCgoKCgoKCYkIyEfHhwaGBcWFhYUExEREQAAAAAAAAAAAAAAAAAA'], items: [
        {"n":"paseo","s":1,"x":42,"y":838.97,"w":466,"layer":1},
        {"n":"terrazas","s":1,"x":210,"y":670.36,"w":564,"layer":1},
        {"n":"escalinata-3-4","s":1,"x":735.46,"y":818.34,"w":1143.1,"layer":2},
        {"n":"hexagono","s":1,"x":983,"y":403.7,"w":648,"layer":2},
      ] },
      '02': { mood: 'bahia', out: ['AAAAAAAAAAAAAgUFBgYGBgUFBQUFBQYGBgYGBgYGBggJCgsMERsuLzAxMjIyMzQ1NTY3ODg4ODk5OTk6Ojs8PDw8PT4+Pj9AQEBAQEBBQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJBQEBAQEBAQD8+Pj08PDw8PDs6OTk5OTk4ODg3NjY1NDMyMjIxMC8uHBIOCwoJCAYGBgYGBgYGBgYGBgYGBgUFBQUFBQYGBgYFBQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYICIjJCYmKCgoKCoqKioqKioqKisrKysrKysrKysrKioqKioqKioqKioqKioqKioqKioqKioqKioqKisrKysrKysrKysrKioqKioqKioqKCgoKCYlJCMiIBgYGBgYGBgYGBgYGBgZGhoaGhoaGhscHBwdHR4eHh8fICAgICAgICAgICIiISIiIiMkJCQkJSUlJSUlJSUlJSYmJiUlJicnJygoKCgoKCgoKCssLC40OTo8PkJTWV5gYWJkZWZoaWprbnJ5f4eOj4+Xl5iYmJmYmJiYmJiYl5eXl5aWlpaVlZWUlJSUlJOSkpGQkJCQkI+Ojo2NjIuJiYmJiYmJiYmIh4aFhISCgoGAS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS2VmZmdoaWpqbGxtbm5wcHFycnJycnJycnJ1dnZ3eHh5eXp6enp6enp6fHx8fH19fX19fn5+fn5+fn5+fn5+fn59fHZ2dnFkWlhWVVRTUlFEQD8/Pz8+Pj49LCsrKCgoKCgoKCgoJycmJiUlJiYmJSUlJSUlJSUlJSQkJCMjIiIiIiEiICAgICAgICAgIB8fHh4dHRwcHBsbGhoaGhoaGRkYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQAABQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAAMCUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFADAAAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAABQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAABhARUpOUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUE1JRUANAAAAAAAAAAATExMUFRcZGxweHh4eHyEjJCYoKistLzAyNDU1NTU1NTU1NTs7Ojs9P0FDREZHSEhISEhISEhISk5NS0hKTVBQUFBQUFBQUFBQUABQUAAAUFBQUAAAAFBQUFBQUFBQUFBQUAAAAAAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUBVQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQCFBQUAAAAFBQUFBQUABQUFBQUFBQUBIMUFAAUFBQUFBQUFBQUFBPTElITU5LSEhISEhISEhISEZFQ0FAPj08PTk7NTU1NTU1NTU1MzEwLiwqKSclJCIgHh4eHh0bGhgWFRMTExMAAAAAAAAAAAAA'], items: [
        {"n":"escalinata-3-4","s":1,"x":430.58,"y":801.08,"w":1457.8,"layer":2},
        {"n":"gemelas","s":1,"x":737,"y":348.39,"w":845,"layer":2},
        {"n":"hangar","s":1,"x":61,"y":787.65,"w":351,"layer":2},
        {"n":"mirador","s":0,"x":122,"y":9.21,"w":555,"layer":2},
        {"n":"voladizo","s":0,"x":38,"y":-8,"w":747,"layer":3},
      ] },
      '03': { mood: 'bahia', out: ['AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYGBoaHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwdHR0dHR0dHR0dHR4eHh4eHh4eHh4eHh4eHh4fHx8fHx8fHx8gICAgICAgICAgICAgICAgICEhISEhISEhISIiIiIiIiIiIiIiIiIiIiIiIiMjIyMjIyMjIyQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUmJiYmJiYmJiYmJiYmJiYmJicnJycnJycnJygoKCgoKCgoKCgoKCgoKCgoKSkpKSkpKSkpKSoqKioqKioqKioqKioqKiorKysrKysrKysrLCwsLCwsLCwsLCwsLCwsLC0tLS0tLS0tLS0tLi4uLi4uLi4vMDIzNDU2ODg6Ojo6Ojs7PT0+Pj4+Pj4+Pj4+Pj4/Pz8/Pz8/Pz8/QEBAQEBAQEBAQEA/Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pz9AQEBAQEBAQEBAQD8/Pz8/Pz8/Pz4+Pj4+Pj4+Pj4+Pj49PTs6Ojo6Ojk4NzY1NDMyMC8uLBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAAAAeJQAAJQAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA6AAAAADsAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABKAAAASwAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAQAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFBQUFBQUFBQUFAwEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'], items: [
        {"n":"rampa","s":1,"x":62,"y":777.31,"w":1106,"layer":2},
        {"n":"hangar","s":1,"x":1100,"y":704.94,"w":662,"layer":2},
        {"n":"estacion","s":2,"x":700,"y":299.15,"w":696,"layer":3},
      ] },
      '04': { mood: 'bahia', out: ['AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgMDAwMDAwMDAwMDAwMDAwMDAwMDAwPEBARExQUFRYXGBweHyAgICAgISIjJCUmKCgpKissLjAxMjIyMjIzNDY2ODo6Ozw8PT4/REVHSElJWVpaXF9iY2RkZGVlZWVlZWVmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZWVlZWVlZGRkZGNiXlxaWllJSUhGREM/Pj08PDw6Ojg2NjQzMjIyMjEwLiwrKikoJyYlJCIiICAgICAfHBoYFxYWFRQUERAQDwwMDAwMDAwMDAwMDAwIAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGRkaGhobHBwcHBwcHB0dHh4eHx8gICAhIiIiIyMjIyMjIyMjIyMjJSUkJCUmJiYnJygoKCkpKSkpKSkpKSkpKSorKiopKSoqKywsLCwsLCwsLCwsLCwsMDAwQFVWV1hYWFlaWlpaW1tbXFxcXl5fX2BgYGFhYWJiYmJiY2NkZGRkZGRlZWVmZmZmZmZmZmZmZmZmZ2dnZ2dnZ2dnaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGpsbW5wcHBwcXFycnJycnJycnJycnJycnJycnJycnFxcXFxcXFxcXFxcHBwcHBwcHBwcHBwb29ubm5tbGlnZmZmZmdnZ2dmZmZmZmZmZmRjYmJhYF9eXFtaWlpZWFdCQDAwMDAsLCwsLCwsLCwsLCwsLCsqKikpKioqKSkpKSkpKSkpKSkpKCgoKCcnJiYmJSUlJCUkIyMjIyMjIyMjIyMiIiEhICAgHx8eHh4dHBwcHBwcHBwcGhoaGRkYGBkZGRoaGhwcHBgYGBkZGBgcHR0dHR0cGxoZGBgYGBgbHBwcGBgYGRkZGRkZGRkZGRkYGBgYGBgYGBgcHBscHB0dHR0cHBgYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUAAAHBxQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUABQUFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQDRMXITVQUFBQUFBQUE9QUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBPTlBQUFBQUFAAAAAXEwxQUFBQUABQUFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFAAUFBQUFBQUFBQUFBQUFAcHAAAUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAFBQVFxcYGhsdHyAiJCUlJSUmJykqLC4wMTM1Nzg6PD0/QUFCQkJCQkJCQkJCSUlHSEpMTlBQUFBQUFBQUFBQUFBQUFBQUFAAUABQUFBQUFBQUFBQUFBQUFBQUFBQAFBQAAAVHik7PkJQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAAAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUABQTkZCPiwfFQ4YD1BQUABQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQT01MSktLRUlEQkJCQUFBQkFBQUE/PTs6ODY0MzEvLSwqKCclJSUlJSQkIB4dGxkYFxkaGgAFBQAAAAALDBAQDQ8DAAgiCAAIBgQAAAALAAAAAAAAAAsAAAASEhISEhISEhEAAAsMDg8PDwEAABoAAAshCQAAAAsAAAAAAAAAAAAAAAAAAAAA'], items: [
        {"n":"paseo","s":1,"x":1392,"y":838.52,"w":471,"layer":1},
        {"n":"pasarela","s":0,"x":1059,"y":-22.93,"w":826,"layer":1},
        {"n":"escalinata-2-3","s":1,"x":78.06,"y":782.01,"w":1519.9,"layer":2},
        {"n":"turbina","s":1,"x":457,"y":503.58,"w":762,"layer":2},
        {"n":"bobina","s":0,"x":1134,"y":37.13,"w":706,"layer":2},
        {"n":"voladizo","s":0,"x":1050,"y":16,"w":844,"layer":3},
      ] },
      '05': { mood: 'transbordo', out: ['AAAAAAAAAAAAAAAAAAAAAAAHCwwMDAwMDAwMDAwMDAwMDAwMDAwODxAREhMUFxwoP0BBQkNERERFRkZHSElKSktMTExMTE1NTU1OTk9QUFBRUVFSUlNUVFRVVVZWVlZWVldYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhXV1ZWVlZWVVVVVFRTU1JSUVFRUFBQT05NTU1NTUxMTExMS0pJSEhHRkZFREREQ0JBQD4nHBYUExIQEA4MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCwcAAAAAAAAAAAAAAAAAAAAAAAAHCwsLCwsLCwsLCwsLCwsLCwsLCwsNDg4PEBITExQVFhocHR4eHh4eHyAhIiMkJiYnKCkrLS4vLy8wMDAyMjQ1Nzg4OTk6PD9BQ0RFRVRVVVhaXl5fX2BgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYF9fXl1ZVlVVVEVEQ0JAPDs6OTk4NzY0MzIxMC8vLy8uLSooKCYmJSQjISAfHh4eHh4dGRcWFRQTExIQDw4OCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwoHAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBoaGxscHBwcHR0dHR4eHh8gICAhISIiIiMjJCQkJCQkJCQkJCQlJSYmJicoKCgpKSoqKisrLCwtLS4uLi8vMDAwMTEyMjIyMjIyMjIyMjIyMjIyMjIyMjIyNDY2NDQ0NTU2NjY3Nzg4OTk6Ojo7Ozw8PD09PT0+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4/QUE/P0FAPj4+Pj4+P0BAQUJCQ0NEREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREQ0NCQkFAQD8+Pj4+PkBAP0FBPz4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj49PT09PDw8Ozs6Ojo5OTg4Nzc2NjY1NjY2NDM1NTQyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMTEwMC8vLi4uLSwsLCsrKioqKSkoKCgnJiYmJSUkJCQkJCQkJCQkJCMjIiIiISAgIB8fHh4eHR0dHRwcHBwbGxoaGRgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFAAAB0eUFBQUFBQUFBQUFBQUFBQUFAAUFBQUFBQUFAQAxJQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQCQAAAABQUFBQUABQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUB4eAABQUFBQUFBQUFBQUFBQUFBQUFAKHB1QUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUABQUFBQUFBQUFBQUFBQUFBQUFAAUFBQUFBQUFBQUFBQUFBQUFBQUABQUFBQUAwSFiE1UFBQUFBQUE9LTE1OT09QUFBQUFBQUFBQUFBQUFBQUFBQUFBQT05NTUtLT1BQUFBQUAAAGhUQAFBQUFAAUFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFBQUFBQUFBQUFAAAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAdHQAAUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACcpKywuLzEyMzM0NTc4Ojw+QEFDREZISUtNTk9PT09PT09QUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFAAUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFABUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFAAUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUE9PT09PT09PTk1LSUdGREJBPz08Ojg3NTQzMzIxLy0sKignAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'], items: [
        {"n":"pasarela","s":0,"x":79,"y":-29.35,"w":866,"layer":1},
        {"n":"pasarela","s":0,"x":1037,"y":-30.26,"w":848,"layer":1},
        {"n":"mirador","s":0,"x":154,"y":34.75,"w":692,"layer":2},
        {"n":"bobina","s":0,"x":1112,"y":32.02,"w":677,"layer":2},
        {"n":"escalinata","s":1,"x":112,"y":684.74,"w":1666,"layer":2},
        {"n":"voladizo","s":0,"x":70,"y":12,"w":884,"layer":3},
        {"n":"voladizo","s":0,"x":1028,"y":10,"w":866,"layer":3},
      ] },
      '06': { mood: 'transbordo', out: ['AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFBQUFBQUFBQUFBQUFBQUFBQUFBQYHCAkKCgsMEBISEhISExQWFhgYGRocHh4fHx8gISIkJSYmJygrLS4vOjs8PkJCQ0NDQ0RERERERERERERERERERERERERERERERERDQ0NDQkI/PDs6Ly4tLCgnJiYlJCIiIB8fHx4eGxoZGBcWFBQSEhISEQ4MDAoKCQcGBgUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQGBwgJDBYmKCkqKiorLCwtLi8wMDAwMDAwMjIzMzM0NDQ1NjY2NjY3Nzg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4NzY2NjY2NjU0NDMzMzIyMTAwMDAwMC8uLi0sKyoqKikoJxYOCQgHBgQEBAQEBAQEBAQEBAQEBAQEBAQBAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBkZGRoaGhsbHBwcHR0dHR0dHh4eHh8gICAhISIiIiMjJCQlJSYmJiYmJiYmJiYmJiYmKCgnKCgoKSkqKiorKywsLCwtLS0tLS0tLS0tLS0tLy8vLy0tLS4uLzAwMDAxMTExMTExMTE1NTZCQ0VGR0pLTE1OUFFSU1RUVVddY2RlZmd/gIGCg4SEhYaHiIiJioqLjI2Njo+QkJGSkpOUlJWVlpeXmJiYmJmZmpqampqbm5ubm5uampqampubm5ubm5uajY6Ojo6Ojo6Ojo6Pj4+Pj4+Pj46Ojo6Ojo6Ojo6NjZubm5ubm5uampqampqbm5ubm5uampqampmZmJiYmJeWlpWUlJOSkpGQkI+Ojo2MjIuKiYiIh4aFhISDgoGAf2dmZmVkYFtWVVRTUlFQT05NTEpJRkZFQkI2NTUxMTExMTExMTEwMDAwLy4uLS0uLi8vLS0tLS0tLS0tLS0tLSwsLCwsKysqKikpKCgoKCcnKCYmJiYmJiYmJiYmJiYlJSQkJCMjIiIiISAgIB8fHh4eHR0dHR0dHRwcGxsaGhoZGRkZGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUABQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUABQUFBQAFBQUFBQUFBQUFBQUFAAUFBQUFBQUFBQUFBQUFBQUFBQAAwRHlBQUFBQOzg4OTo6O1BQUFBQUFBQUFBQUFA7Ojk5ODg3UFBQUFAAEw0AUFBQAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAlBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUAAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAAAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUAAAUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABYYGhsdHR4fISMlJygqLC0tLS0tLi8xMjQ2ODo7PT9AQkRFR0lLTE5PT09PT09PT09PT09QUABQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUABQAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAOUFBQUAJQUFBQUFBQUFBQUAAAAFBQUFAWHSMqMVBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUD85KCclIyIfHh0aFAkAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUAQSGhwdICEjJCcoNTtQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFA4KyIcAFBQUFBQAABQUFBQUFBQUFBQUFAAUFAAFA1QUAtQUFBQUFBQUFBQUFBQUFBQUFBQUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBPT09PT09PT09PTk5NTEpIRkVDQT8+PDo5NzUzMTAuLS0tLS0sKyknJSQiIB8dHRwbGRgWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'], items: [
        {"n":"escalinata-1-4","s":1,"x":115.58,"y":763.85,"w":1715.8,"layer":2},
        {"n":"fusion","s":1,"x":547,"y":337.33,"w":853,"layer":2},
        {"n":"bobina","s":0,"x":243,"y":7.14,"w":504,"layer":2},
        {"n":"mirador","s":0,"x":1339,"y":4.84,"w":477,"layer":2},
        {"n":"voladizo","s":0,"x":159,"y":-8,"w":696,"layer":3},
        {"n":"voladizo","s":0,"x":1255,"y":-8,"w":639,"layer":3},
      ] },
      '07': { mood: 'transbordo', out: ['AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYHiEhICIiISIiIB4eHh0aHh4eHhgYGBgYGxwcHBwcHBwcHBwcHBwcHBwcGBgYHh4eHhgYGBgYGBgYGBoaGxsaHB0dHB8fHx4YGBkZGhoaGhocHiAgICEgICAeHh4dHRoaGhsbGxsbHh4eHx0dHh4fHyAgICEhIiIiIiIiIiIiIiIkIyMkJCQlJSYmJicnJycnJycnJycnJygpKSgnJygpKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKikoKCcoKCknJycnJycnJycnJycnJiYmJSUkJCQkIyQiIiIiIiIiIiIiIiEhICAgHx4eHh0dHBwcGxsbGxsaGhoZGRgYGBgYGBgYGBgYHyMkOzw8PD0+Pj4+Pj4+Pj09PTw8PDw7Ozs6Ojo6OTk4ODg4ODc3NzY2NjY1NTU0NDQ0NDQzMzMyMjIyMjExMTAwLy8vLi4uLi4uLi4tLS0tLCwsLCwsLCwrKysrKioqKioqKiopKSkpKCgoKCgoKCcmJSUlJSUkJCQkJCMjIiIhGBgYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0PAAALERMSMg8AAAwKAAAAJgAAAA0ACwwMGh4eHh4eHh8fHx8fHx4cHAIADAwMAAAAAA8PCwwMDAsPCwAFGRgXAQYHBwAAACgMDBARGBgYARQAAAAODDoNAQAALQoAABweHyEiIyMjAAAAACorLS8xMjQ2Nzk7PT09PT09PT09PT5EQ0JERkdJS01OUFBQUFBQUFBQUFBQUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQT05MSklHRURGQURAPT09PT09PT09PDs5NzU0MjAuLSspKCYkIyMjIyIgHx0bGhgWFhUUFAAAAAAAFAZHABIiUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAQBMS0tKSklIR0ZFRENCCwgAAAAAAAAAAAAAAAAAAAAAAAAA'], items: [
        {"n":"terminal","s":1,"x":1323,"y":710.99,"w":532,"layer":1},
        {"n":"paseo","s":1,"x":188,"y":822.83,"w":645,"layer":2},
        {"n":"escalinata","s":1,"x":544,"y":789.59,"w":776,"layer":2},
        {"n":"estacion","s":2,"x":499.5,"y":277.8,"w":917,"layer":3},
      ] },
      '08': { mood: 'transbordo', out: ['AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoOEBAQEBAQEBAQEBAQEBAQEBAQEBMUFBUWFxcaGxscHB0eHyMnKCkqKioqKiorLCwuLzAxMjM0NTY2Nzg5PD4/QEBBQUFBQkJERUZHSEpLTE1NTk5PUFJWWFpcXV5eXnJzc3R2en5/gICBgYGCgoKCgoKCgoKCgoKCgoKCg4ODg4ODg4ODg4ODg4ODg4ODg4ODgoKCgoKCgoKCgoKCgoKCgYGBgYCAf315dnR0c3JeXl1cWllXU1JQT05OTk1MS0pIR0ZEREJBQUFBQEA/Pjw5ODc2NTQ0MzIwLy4sLCsqKioqKikoJSIgIB4eHRwbGxoXFhYVFBIQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQCwoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGhsbGxsbGxsbGxscHBwcHBwcHBwcHBwcHBwcHB0dHR0dHR0dHR0eHh4eHh4eHh4eHh4eHh4eHh8fHx8fHx8fHx8gICAgICAgICAgICAgICAgISEhISEhISEhISIiIiIiIiIiIiQkJSUmJiYmJiYnJycnJycnJycnJyYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJycnJycnJycnJyYmJiYmJiYlJSQjIiEgHhgYGBgYGBgYGBgYGBgYGBgZGRoaGhsbHBwcHBwcHBwdHR4eHh8fHx8fHx8fICAgHyAhISEhISEhISEhISMkLjs8PD09Pj4+Pj9AQEFCQkJCQkNDQ0RERERERUVFRUVFRUZGRkZGRkZGRkZGRkZGRkZGRkZGR0hKS0xMTExMTExMTExMTExMTExMTExMTExMTExMTEtLS0tKSkpIRUVGRkZGRkVFRUVDQ0JBQD4+PTw8LiQjISEhISEhISEhISEgICAgIB8fHx8fHx8fHh4eHR4dHBwcHBwcHBwbGhoaGRkYGBgYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUAsAJSdQUFBQUFBQUFBQUFBQUFBQUABQUFBQUFBQUFBQUFBQUABQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAAUFBQUFBQUBAXHB8sPQBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUAAAACAcFg9QUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUABQUFBQUFBQUFBQUFBQUFBQUFBQUFAAAFBQUFBQUFBQUABQUFBQUABQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUCclEABQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMTExMTExMTExMTExMUFBQVFRUWFhYWFxcXGBgYGRkZGRoaGxsbGxwcHB0dHR4eHh4fHx8gICAgISEhIiIiIyMjJCQkJCUlJSYmJiYnJycoKCgoKSkpKioqKysrKywsLC0tLS4uLi4vLy8wMDAxMTEyMjIyMzMzNDQ0NTU1NTY2Njc3Nzg4ODk5Ojo7PUFFRkdLTExMTE1OTk5PT09PT09PTk1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NT09PT09PT09OTk1MTExMS0pGRkRAOzccAAAAAAAAAAAAABAQEBITExMVFhgaGx0fISIiIiIiIiQmJigqKy0vLy8vLy8vMTMzLzI1Njc3Nzc3Nzc3NwBAAAoSIydQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAAUFBQUFBQUFBQUFBQUFBQUCkmFgwAAEA/Nzc3Nzc3Nzc3NzY0MTEzMy8vLy8vLy8uLCooJygmIyIiIiIiISAeHBsZFxUUExMSERAQAAAAAAAAAAAAAAAA'], items: [
        {"n":"pasarela","s":0,"x":146,"y":-33.98,"w":1075,"layer":1},
        {"n":"rampa","s":1,"x":109,"y":823.44,"w":614,"layer":1},
        {"n":"bobina","s":0,"x":221,"y":51.2,"w":901,"layer":2},
        {"n":"hangar","s":1,"x":660,"y":803.34,"w":292,"layer":2},
        {"n":"escalinata-1-6","s":1,"x":972.58,"y":826.51,"w":916.84,"layer":2},
        {"n":"turbina","s":1,"x":1194,"y":653.45,"w":474,"layer":2},
        {"n":"voladizo","s":0,"x":137,"y":20,"w":1093,"layer":3},
      ] },
      '09': { mood: 'centro', out: ['AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBAREhISEhISEhISEhISEhISEhISFxgZGhocHR4fIigpOjxbXF1eYGBhYmJiY2NkZWZmZ2hoaWprbGxtbW1ubm5ubm5ubm9vcHBxcnNzdHR0dHR1dXZ2d3h4eXl6enp6enp6ent7fHx9fX5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn18fHx7enp6enp6enp6eXh4d3Z2dnV0dHR0dHNzcnJxcG9vb25ubm5ubm5tbW1sbGtqamloZ2ZmZWRjY2JiYmFgYF5eXFtaOiooIh4eHBwaGRgXEhISEhISEhISEhISEhISEhISEhISEhISEhEMAAAAAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgjJCU+Pj8/QEBBQUFBQUFAQEBAQD8/Pz4+Pj49PTw8PDw7Ozs6Ojo6OTk5ODg4ODc3NzY2NjY2NjU1NTU0NDQ0NDMzMzIxMTEwMDAwMDAvLy8vLy8uLi4uLi4uLi0tLS0tLCwsLCwsLCsrKysqKioqKioqKSkpKSgnJiYmJiYmJiUlJSQkJCQjIhgYGBgYGBgZGRoaGhoaGxscHB0dHh4eHx8fHx8fHx8gICAhISIiIiMkJCQlJSYmJicnKCgpKSkpKSkpKSkpKSkpKSkpKiosLCsrLCwsLS0uLi8vMDAwMTEyMjIyMjIyMjIyMjIyMjIyMjI0NDM0MzIyMjIzNDQ1NjY2Njc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc2NjY2NTQ0MzIyMjQ0MzQzMjIyMjIyMjIyMjIyMjIyMjIyMTEwMDAvLy4uLS0sLCwtLCosLCoqKikpKSkpKSkpKSkpKSkpKCgoJyYmJiUlJCQkIyMiIiIhICAgHx8fHx8fHx8eHh4dHRwcGxsaGhoaGhkZGBgYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQDQAoK1BQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFBQUABQFSALGlBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQGgsAAFAAAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAvKQAOUFBQUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACUsNEyVQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAQBQUFBPTk5NTEtLSUhHRg0JBAAAAAAAABsdHyAiIyMkJicpKy0uMDEzNTY3Nzc3Nzc5Ojw9P0FDREZISkxNT1BQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAAAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUE9NTEpIR0VDQUA+PDs5Nzc3Nzc3NjUzMTAuLSspJyYkIyMiIR8eHAAAAAAAAAAAAAAAAAAAAAAA'], items: [
        {"n":"pasarela","s":0,"x":729,"y":-34.33,"w":1147,"layer":1},
        {"n":"terminal","s":1,"x":93,"y":699.48,"w":568,"layer":2},
        {"n":"escalinata","s":1,"x":666,"y":739.87,"w":1198,"layer":2},
        {"n":"mirador","s":0,"x":804,"y":58.11,"w":973,"layer":2},
        {"n":"voladizo","s":0,"x":720,"y":24,"w":1165,"layer":3},
      ] },
      '10': { mood: 'centro', out: ['AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAUHBwgJDA4ODg4PEBESExQVFxgYGBkaGx0eHh8iJCUlLi8yNDU1NTU1NjY2NjY2NjY2NjY2NjY2NjY1NTU1NTQ0MC8uJSQiIB4eHRwaGhgYGBcVFBMSERAODg4ODAoICAcGBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQBAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBkZGRoaGhsbHBwcHR0dHR0dHh4eHx8gICAhIiIiIyMkJCQlJSYmJiYmJiYmJiYmJiYoKCcnKCgoKSoqKisrLCwsLCwsLCwsLCwsLCwsLCwuLy4uLSwsLi4vMDAwMDAwMDAwMDAwMDA0NDQ3PkJDRUZMXGJmaGprbG1ucHFydHd8g4qQlpadnp+foKCgoKCfn5+fnp6enp6enZ2dnJycnJubm5qamZiYmJiXl5aWlZWUlJOQkJCQkJCQkJCQjo6MjIuKiYiGU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTbG1ub3BxcnJzdHV2dnd4eXp6enp6enp6en1+fn9/gICBgYGCgoKCgoKDhISEhIWFhYWFhYWGhoaGhoaGhoaGhYSCfn58cGVgX15dXFtZTElISEhIRkZGRjQ0NDAwMDAwMDAwMDAwMDAvLi4tLCwuLi4uLCwsLCwsLCwsLCwsLCwsLCwrKyoqKikpKCgoKCcoKCYmJiYmJiYmJiYmJiYlJSQkIyMiIiIhISAgIB8eHh4dHR0dHR0dHBwcGxoaGhkZGRkYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAAUFBQCA0eUFBQUCwsLS4uUFBQUFBQUFBQUFAuLi0sK1BQUFAAAAoAUFAAUFBQUABQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFhcZGhwdHR4gIiQlJykqLC0tLS0tLjAxMzU2ODo8Pj9BQ0RGSElLTU5OTk5OTk5OTk5OTk9QUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFAAUFBQUFBQUFBQUFBQUFBQUFBQUFAAUFAAAFBQUFAAAAAAUFBQUFBQUFBQUFAAAAAAUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFAAUFAAAABQUFBQUFAAUABQUFBQUFASDVBQAFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAAUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAE9OTk5OTk5OTk5OTk5MS0lHRURCQD48Ozk3NjQyMC8tLS0tLSwrKScmJCIhHx0dHBsaGBYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'], items: [
        {"n":"escalinata-1-4","s":1,"x":102.23,"y":764.76,"w":1702.5,"layer":2},
        {"n":"gemelas","s":1,"x":537,"y":319.53,"w":833,"layer":2},
        {"n":"bobina","s":0,"x":1390,"y":2.78,"w":404,"layer":2},
        {"n":"voladizo","s":0,"x":1306,"y":-8,"w":588,"layer":3},
      ] },
      '11': { mood: 'centro', out: ['AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgpKiorKywsLCwtLi4vLy8wMDAwMDExMTIyMjIyMjIyMjIyMjIzMzMzMzMzMzMzMzM0Njc4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4Nzc3NzY2MzIyMjIyMjIyMjEwLy4tLCsqKh4YGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhobGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHB0dHR0dHR0dHR0eHh4eHh4eHh4eHh4eHh4eHh8fHx8fHx8fHx8gICAgICAgICAgICAgICAgICEhISEhISEhISEiIiIiIiIiIiIiIiIiIiIiIiMjIyMjIyMjIyMkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSYoKSosLC4uLy8vMDExMTExMTEyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMTExMTExMC8vLy4uLCwqKSgnJRgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHDx8jUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQAFBQUFBQUFBQUFBQUFBQJCAOAAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADABoaGhoaGhoaGhoaABoaGgAAABsAABwAHR0eHh4eAAAfAAAgAAAAAAAiIgAjAAAAJAAAJQAAJiYAACcAACgAACkAKioqACsrAAAsLAAALQAALi4ALy8AMDAAMTExADIyADMzAAA0NAA1NTY2Njc3NzcAADgAADk5Ojo6Ozs7ADw8AD09PQA+PgAAPwAAAEAAAEFCQkJDQ0NDAEREAABFAEZGAEdHRwBIS1BQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQDgAAAAAAAAAAAAAAAAAA'], items: [
        {"n":"turbina","s":1,"x":132,"y":733.45,"w":424,"layer":2},
        {"n":"rampa","s":1,"x":727,"y":804.31,"w":818,"layer":2},
        {"n":"hangar","s":1,"x":1402,"y":757.06,"w":466,"layer":2},
        {"n":"estacion","s":2,"x":522.5,"y":367.51,"w":755,"layer":3},
      ] },
      '12': { mood: 'centro', out: ['AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA', 'GBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGB4gICAmJiYmKCosLS4uLjQ0NDAwMDA3ODk6Ojo7PDw8PT09PT09PT08PENEQ0M+P0BBQkJCQkJBQUFCQkNDREREQ0NDQkFBQEBAQEA/Pz8+PTk9QEBCQkFCQkFBQUE/Pj4/Pz4+Pjw8NDMzMzMyMTAuLi4qKSknJiUeHh0aGhoaGhsbHBwcHR4eHh4eHh4eHh4eICAgICAhIiIiIiMjIyMjIyMjJCQkIyMkJCUlJSUlJSUlJSUlJSkpKjQ1Nzg6PD0+P0BBQkNERUhOUlJTVGlqamxsbW5vcHBxcnJzdHV2dnd4eHl6ent7fH19fn5+fn9/gICAgICAgICAgICAgICAgICBgHR1dXV1dXZ2dnZ2dnZ2dnZ2dnZ2dnZ1dXV1dIGBgICAgICAgICAgICAgICAgIB/f35+fn59fXx8e3p6eXh4d3Z2dXRzcnJxcG9ubm1sa2pqaVRTUlJPSUVEQ0JCQD8+PTw6ODc2NDMpKSUlJSUlJSUlJSUlJSQkIyMkJCMjIyMjIyMjIyMiIiIhICAgICAfHh4eHh4eHh4eHh0cHBwbGxoaGhoaGhkZGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgY'],
        whole: ['UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQ', 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYNEQAATAAAAAwAGh0hUABQAFBQUFAADRUZHB4iUFBQUFBQUFBQUFBQUABQAABQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUA8IAFAAABIAExFQGRESAgACEgBQEQANAAAAUBkXABQQCAAAAQAcGhgQCwAuDAQaGhocHR8hIyQmKCorLS4uLi4uLi4uMzQzNTY4Ojw9Pj8/Pz8/Pz8/QgBEQEBDRkhISUlJSUlJSUlJSQALDgpQUFAAUFBQUFBQUFBQUAAAUFBQUBUaIShQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAyIiAeHRsZGBYPAlBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUAYSFhgaHB4fISMyUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQJx8ZAFBQUFAAAFBQUFBQUFBQUFAAUFAADQALAElJSUlJSUlJSUlJSEZEQT9DREA/Pz8/Pz8/Pz89PDo4NjU1MzMvLi4uLi4uLi0rKigmJSMhHx0cGhoaGhgXFRMSEhIAAAAAAAAAAAAAAAAAAAAAAAAA'], items: [
        {"n":"terrazas","s":1,"x":103,"y":687.91,"w":517,"layer":1},
        {"n":"escalinata-3-4","s":1,"x":564.41,"y":810.16,"w":1292.2,"layer":2},
        {"n":"fusion","s":1,"x":846,"y":444.23,"w":729,"layer":2},
      ] },
    },
  };

  // The stage of the sky city: «Cénit», the twelve stretches of the author (zenith-map.js) one after another (rules/zenith.js), what is behind them (draw/zenith-show.js) and the trains that cross the way (rules/lane-trains.js).
  const K = 544 / 1920;
  const CITY = {
    // Its buildings at half the size at which they fill the screen, as the author asked, so that there is room to fly: two of his screens fit in the height of the way. Never redrawn, only smaller.
    k: K, step: 1920, deep: 960, far: .37, // `far`: units for each pixel of the towers, the rails and the cars behind
    // The three times of day, by the stretch where each one begins, and which stretches are of each one in his viewer. Where one ends there is a shaft with lifts from end to end.
    moods: [['bahia', 0], ['transbordo', 9], ['centro', 18]],
    low: [90, 80], // how far the floor and the ceiling come out, at most, where a ship of the middle waits, at the beginning and in front of the boss
    isle: [170, 300], around: 92, // where the middle of what floats is, and least height left over and under it
    bare: 40, // pixels without a hole that there have to be behind an edge for something to stand on it
  };
  // The trains: with no rail, faster than anything else, over the whole screen. The author asked for them so, with a warning at the right edge first; to run into one is to run into the ground.
  // How many there are is in lane.js. `warn`: seconds from the warning until it comes in; `v`: units a second; `wide`, `high`: its size; `hull`: half of what hurts. `clear`: what there has to be between its line and any building. `pairs`: from which part of the way two come at once, and `apart`: least and most between their lines.
  // `seek`: one of each so many keeps its own line instead of the nearest one to the ship. `quiet`: units after the place of a ship of the middle without any.
  const TRAIN = { warn: 1.35, v: 1750, wide: 2103 * K, high: 104 * K, hull: 11, clear: 36, pairs: .45, apart: [86, 150], seek: 3, quiet: 900 };
  RIGS['13'] = RIGS['01']; SHAPES['13/rotor'] = SHAPES['01/rotor']; // its cannons are those of the docks

  // The stage of the crystal desert as its author left it (scripts/vidrio.py): do not edit. In the pixels of his viewer, 1920 × 960 for each stretch.
  //   `pieces`: size of each picture. `edges`: the outline of each crystal and of the shell of the boss, in the pixels of its own picture. `ground`: how high the sand is, every 4 pixels, and it begins again with each stretch.
  //   `sections`: `far` and `middle`, what stands behind (`x`, its middle; `h`, its height; `base`, where its foot is), and `mirrors` (`x`, its left side). `bands`: the strips of the sand, and at what height each one goes.
  const GLASS_MAP = {
    pieces: {
      soberana: {"w":876,"h":868},
      mano: {"w":641,"h":871},
      orante: {"w":862,"h":874},
      caido: {"w":881,"h":832},
      velo: {"w":684,"h":1023},
      yelmo: {"w":699,"h":1024},
      obeliscos: {"w":563,"h":448},
      arboles: {"w":733,"h":402},
      arco: {"w":949,"h":385},
      agujas: {"w":567,"h":416},
      ambar: {"w":476,"h":1001},
      corona: {"w":560,"h":482},
      rubi: {"w":446,"h":1000},
      ascua: {"w":774,"h":379},
      jade: {"w":480,"h":982},
      bisel: {"w":638,"h":513},
      coraza: {"w":1508,"h":1014},
      frente: {"w":1153,"h":1234},
      puerta: {"w":878,"h":1511},
      vivo: {"w":240,"h":500},
    },
    edges: {
      ambar: [[21,973],[56,670],[84,524],[138,397],[416,39],[473,2],[393,711],[406,725],[388,836],[410,858],[395,970]],
      corona: [[84,460],[92,421],[117,415],[76,269],[110,202],[166,243],[202,326],[403,45],[529,3],[537,91],[403,357],[477,338],[444,459]],
      rubi: [[35,967],[52,908],[39,838],[59,791],[83,802],[91,158],[146,2],[373,319],[382,380],[386,714],[410,873],[426,961]],
      ascua: [[79,351],[141,227],[216,166],[365,110],[394,89],[550,18],[589,5],[772,3],[669,155],[459,276],[366,354]],
      jade: [[72,949],[68,787],[80,762],[111,774],[8,229],[3,33],[8,1],[77,47],[359,355],[430,634],[448,919]],
      bisel: [[58,496],[507,61],[636,2],[614,124],[543,217],[544,262],[483,335],[431,434],[395,496]],
      coraza: [[1,431],[69,346],[69,86],[235,25],[436,27],[439,7],[526,11],[554,44],[716,46],[754,1],[801,45],[957,45],[985,9],[1068,8],[1071,26],[1278,26],[1440,92],[1440,341],[1505,436],[1471,472],[1484,594],[1476,616],[1371,616],[1325,816],[1242,920],[1089,1011],[972,992],[938,847],[938,378],[576,378],[563,845],[537,992],[409,1011],[250,919],[176,825],[144,615],[25,611],[20,550],[34,467]],
    },
    bands: {"suelo":{"w":1920,"h":181,"y":789},"cresta":{"w":2890,"h":221,"y":759},"orilla":{"w":1520,"h":202,"y":862}},
    ground: 'SUpKS0tMTU5PT1BRUlJTVFRVVVVVVlZWVlZWVlZVVVRTUlFQT05NTEpJSEdGRkZISElKS0tMTE1OT1BRUlNUVVdYWVpdX2Zpa25wcXJycnBvbWxra2tra2xtbnBxc3R0dXl/gYKEhYaHh4eHh4iJiouMjY2Njo6NjY2NjYyLi4mGg4J+fXx4X15cW1laWltcXF1eXl9gYGBhYWFhYWBgX15dXFtaWFdWVVRTUlFQT05NTEtLSklISEdHRkVFRERDQ0JCQUFBQEA/Pz8+Pj49PT08PDs7Ojo6Ojk5OTk5OTk5Ojo6Ozs7PDw9PT4/P0BAQUJDQ0RFRkdISElKS0xMTU5PUFFRUlNUVFVVVldXWFhZWVlZWlpaWlpaWllZWFhYV1dWVlVVVVlcXmBiY2NkY2FgYmRlZWZmZ2ZkYV9dXl9gYWJjZGZnaGlqbG1ub3BxcnJzdHR0dHV1dHR0dHNzc3JxcXBvb25tbGxra2pqamppaWlpamttbm5wc3R2foCCg4WGh4iJi42Oj5CSk5OVlpeYmZmampmYlZOQkJGRkpOTlJWXmZqbnJ2en6CioqKjpKWlpaamp6eoqKenp6alo5KQj42GVVZYWVtcXF1fYGBhYWJjY2JgQ0REREVGR0dI',
    route: ["01","02","03","04","05","06","07","08","09","10","11","12"],
    sections: {
      '01': { far: [{"n":"arboles","x":329,"h":240,"base":823}], middle: [{"n":"soberana","x":1282,"h":901,"base":970}],
        mirrors: [{"n":"ambar","x":694,"h":353,"base":919},{"n":"bisel","x":1150,"h":335,"base":919},{"n":"rubi","x":1664,"h":225,"base":919}] },
      '02': { far: [{"n":"agujas","x":1400,"h":320,"base":838}], middle: [{"n":"arboles","x":1178,"h":392,"base":902}],
        mirrors: [{"n":"rubi","x":330,"h":456,"base":919},{"n":"ascua","x":883,"h":330,"base":919},{"n":"jade","x":1533,"h":238,"base":919}] },
      '03': { far: [{"n":"obeliscos","x":1470,"h":203,"base":820}], middle: [{"n":"mano","x":964,"h":875,"base":963}],
        mirrors: [{"n":"bisel","x":194,"h":394,"base":919},{"n":"corona","x":1004,"h":319,"base":919},{"n":"ambar","x":1565,"h":519,"base":919}] },
      '04': { far: [{"n":"arco","x":914,"h":382,"base":852}], middle: [{"n":"caido","x":1410,"h":819,"base":1044}],
        mirrors: [{"n":"jade","x":420,"h":602,"base":919},{"n":"ascua","x":774,"h":204,"base":919},{"n":"rubi","x":1480,"h":392,"base":919}] },
      '05': { far: [{"n":"agujas","x":1120,"h":257,"base":817}], middle: [{"n":"obeliscos","x":987,"h":675,"base":899}],
        mirrors: [{"n":"corona","x":59,"h":320,"base":919},{"n":"rubi","x":673,"h":507,"base":919},{"n":"bisel","x":1190,"h":484,"base":919}] },
      '06': { far: [{"n":"arboles","x":943,"h":184,"base":800}], middle: [{"n":"velo","x":324,"h":1083,"base":994},{"n":"yelmo","x":1565,"h":1105,"base":1021}],
        mirrors: [{"n":"ambar","x":183,"h":523,"base":919},{"n":"bisel","x":711,"h":332,"base":919},{"n":"jade","x":1497,"h":460,"base":919}] },
      '07': { far: [{"n":"arco","x":1309,"h":340,"base":811}], middle: [{"n":"agujas","x":1214,"h":585,"base":969}],
        mirrors: [{"n":"ascua","x":79,"h":285,"base":919},{"n":"jade","x":812,"h":407,"base":919},{"n":"rubi","x":1219,"h":614,"base":919},{"n":"corona","x":1567,"h":230,"base":919}] },
      '08': { far: [{"n":"obeliscos","x":921,"h":263,"base":856}], middle: [{"n":"orante","x":1168,"h":1051,"base":1015}],
        mirrors: [{"n":"rubi","x":186,"h":304,"base":919},{"n":"bisel","x":561,"h":424,"base":919},{"n":"ascua","x":1253,"h":281,"base":919}] },
      '09': { far: [{"n":"agujas","x":997,"h":217,"base":831}], middle: [{"n":"arco","x":1184,"h":572,"base":927}],
        mirrors: [{"n":"ambar","x":295,"h":631,"base":919},{"n":"jade","x":787,"h":396,"base":919},{"n":"corona","x":1120,"h":367,"base":919},{"n":"rubi","x":1697,"h":395,"base":919}] },
      '10': { far: [{"n":"arboles","x":1484,"h":197,"base":844}], middle: [{"n":"mano","x":1114,"h":646,"base":1024}],
        mirrors: [{"n":"jade","x":70,"h":310,"base":919},{"n":"ascua","x":320,"h":304,"base":919},{"n":"rubi","x":1091,"h":526,"base":919},{"n":"bisel","x":1450,"h":347,"base":919}] },
      '11': { far: [{"n":"agujas","x":1282,"h":216,"base":822}], middle: [{"n":"obeliscos","x":884,"h":805,"base":970}],
        mirrors: [{"n":"corona","x":190,"h":448,"base":919},{"n":"jade","x":1011,"h":550,"base":919},{"n":"ambar","x":1382,"h":473,"base":919}] },
      '12': { far: [{"n":"obeliscos","x":1678,"h":286,"base":822}], middle: [],
        mirrors: [{"n":"bisel","x":992,"h":342,"base":927}] },
    },
  };

  // What stands on the ground and moves in the last four side stages of the author: «Jardín orbital», «Archivo criogénico», «Arrecife abisal» and «Pecio partido» (rules/lane-mounts.js, draw/strip-rigs.js).
  // All in the pixels of his viewers (STRIP.k units each) and in seconds, with his cycles. Only its head can be broken, and it holds what FLIERS says; its foot stays there.
  // `foot`: half of the ground that has to be even; `room`: how far to each side its way is measured; `least`: the shortest one that is worth it, and `most`, the longest; `whole`: with this much height it has its full size; `free`: what it always leaves, as a part of the height and at most.
  const MOUNT = {
    // The arm of the wreck and the moray of the reef: they look out, come out along a wave and go back. `out`: when it starts, how long it takes, when it goes back, how long. `sway`: how wide its two waves are. `link`: size of each of its links, `head`: that of its head.
    arm: { period: 6, foot: 80, room: 160, whole: 468, free: [.53, 196], least: 250, most: 507, small: [.3, 182], head: 127, link: 65, from: 21, tip: .812, sway: [58, 23], out: [1, 1.34, 3.78, 1.57] },
    moray: { period: 6, foot: 90, room: 170, whole: 409, free: [.51, 196], least: 250, most: 499, small: [.35, 197], head: 119, link: 77, from: 18, tip: .79, sway: [64, 30], out: [1, 1.46, 3.85, 1.58] },
    // The star turns at the end of its stem; the saw of the wreck, round the middle of the way, with nothing that holds it.
    star: { period: 4.8, foot: 90, room: 198, whole: 409, free: [.51, 196], least: 190, most: 303, small: [.35, 197], disk: 213, link: 52 },
    orbit: { period: 4.189, room: 160, r: [92, .157], wide: 55, edge: 19 },
    // The ram of the wreck: it shines, hits and goes back.
    ram: { period: 4.4, warn: .9, foot: 84, room: 160, whole: 468, free: [.53, 196], least: 220, most: 506, part: [.62, 60], small: [.3, 182], rest: 103, head: 104, wide: 85 },
    // Those of the archive share one clock: they load, come out, act and go back.
    rod: { foot: 76, least: 260, saw: 97, rest: 110 }, cell: { foot: 76, least: 260, rest: 122, head: 161, wide: 57 }, grip: { foot: 76, least: 280, rest: 66, head: 151, apart: 48 },
    archive: { period: 5.4, room: 160, whole: 445, tall: 243, free: [.45, 191], most: 512, part: .7, charge: [1.05, 2.38, 3.55, 3.98], extend: [2.26, 2.93, 3.76, 4.87], trap: [2.9, 3.17, 3.66, 4.13], power: [2.45, 2.57, 3.58, 3.8] },
    // The mouth and the wheel of thorns of the garden. Their own clock: they wait, warn, jump, bite, hold and go back.
    snap: { foot: 90, rest: .38, neck: .93 }, thorn: { foot: 90, rest: .72, neck: .78 }, plant: { period: 5.9, steps: [1.48, 1.08, .54, .18, .55, 1.25, .82], reach: [515, .68, 145], least: 190, size: [151, .49] },
    // Two that press from both sides: the double saw of the wreck and the plates of the archive.
    mill: { foot: 70, room: 150, least: 330, gap: [137, .335], swing: [69, .49, 50], saw: 84, half: 74 }, clap: { foot: 80, room: 160, least: 330, gap: [111, .244], slide: 14, rest: 109, half: 92 },
    // The two ends of a beam: how far each one comes out of the wall.
    beam: { foot: 60, room: 110, whole: 468, lip: 45, lens: [74, .138] },
    // The blades of the wreck and the spines of the reef: three from each side, `gap` from one to the next; those of the floor and of the ceiling go by turns.
    comb: { gap: 104, off: 8, free: [.53, 196], most: 373, lag: .16, lip: 16 },
    // What floats among the wreck: its size, as part of the height of the way, and how far from its edge.
    wreck: { share: .37, most: 350, edge: [109, .165] },
    // A wall of blocks of 3 × 3 tiles, and how many times more than one of GROWTH each one holds; `gaps`: how much of its outer column is missing.
    block: { tiles: 3, hold: 1.6, gaps: .45 },
    // A bramble that grows from the floor to the ceiling when it comes into sight. `steps`: the longest a stretch may be, by how many there are; `each`: seconds for each one; `sway`: how far aside it goes, in stretches.
    vine: { steps: { 3: 158, 4: 151, 5: 146, 6: 140 }, each: .47, sway: .34, hold: 1.9, over: 1.13, tip: 1.08, foot: 90, branch: .075, fall: 30 },
  };

  // The branches that the author grew for the brambles of his «Jardín orbital» (recorrido.json): one list for each stretch of stem, and for each tip. In stretches, from the heart of the piece:
  // [picture, the one it grows from (-1: the stem), across, down, turned, long, mirrored, when it begins to grow, when it ends]. Written once, from that file.
  const BRAMBLES = {
    stem: [
      [[0, -1, 0.0, 0.0, 1.291, 1.136, -1, 0.62, 1.42], [0, 0, 1.092, -0.314, 0.381, 0.892, 1, 1.39, 2.03], [1, 1, 1.423, -1.142, 0.214, 0.484, -1, 2.0, 2.48], [2, 1, 1.361, -0.987, 0.115, 0.474, 1, 2.12, 2.58], [1, 0, 0.91, -0.262, 2.356, 0.713, -1, 1.45, 2.1], [0, -1, 0.0, 0.0, -1.077, 0.8, -1, 0.95, 1.53], [2, 5, -0.705, -0.379, -0.499, 0.813, 1, 1.5, 2.13], [1, 5, -0.551, -0.296, -1.289, 0.519, -1, 1.61, 2.2]],
      [[0, -1, 0.0, 0.0, -0.993, 1.336, 1, 0.57, 1.48], [0, 0, -1.119, -0.73, -0.423, 1.048, -1, 1.45, 2.27], [2, 1, -1.55, -1.685, -0.562, 0.98, -1, 2.24, 2.94], [0, 0, -0.871, -0.568, -1.622, 0.924, 1, 1.39, 2.07], [1, 3, -1.794, -0.521, -1.405, 0.811, 1, 2.04, 2.66], [2, 3, -1.565, -0.532, -0.671, 0.819, 1, 1.97, 2.69], [0, -1, 0.0, 0.0, 1.454, 1.089, 1, 0.95, 1.69], [1, 6, 1.082, -0.127, 2.065, 0.705, -1, 1.67, 2.34]],
      [[0, -1, 0.0, 0.0, 1.334, 1.397, 1, 0.57, 1.52], [0, 0, 1.358, -0.327, 0.597, 1.11, -1, 1.49, 2.29], [0, 1, 1.982, -1.245, 0.115, 0.765, -1, 2.25, 2.97], [2, 2, 2.046, -1.805, 0.115, 0.303, 1, 2.86, 3.29], [0, 0, 1.121, -0.27, 1.697, 0.825, 1, 1.44, 2.08], [2, 4, 1.804, -0.184, 0.501, 0.464, -1, 2.15, 2.62], [0, -1, 0.0, 0.0, -0.999, 1.068, -1, 0.82, 1.56], [1, 6, -0.899, -0.578, -0.618, 0.921, 1, 1.53, 2.18], [1, 6, -0.796, -0.511, -0.115, 0.691, 1, 1.65, 2.26]],
      [[0, -1, 0.0, 0.0, -0.772, 1.179, -1, 0.71, 1.46], [0, 0, -0.822, -0.845, -0.289, 0.915, -1, 1.43, 2.13], [1, 1, -1.083, -1.721, -1.206, 0.968, 1, 2.11, 2.75], [2, 1, -1.017, -1.5, -0.115, 0.595, 1, 2.06, 2.66], [0, 0, -0.733, -0.753, -1.53, 0.729, -1, 1.43, 2.08], [1, 4, -1.461, -0.783, -0.892, 0.742, -1, 2.05, 2.72], [2, 4, -1.35, -0.779, -2.38, 0.319, -1, 2.18, 2.66]],
      [[0, -1, 0.0, 0.0, 0.586, 1.326, 1, 0.65, 1.6], [0, 0, 0.733, -1.105, 0.322, 1.036, -1, 1.57, 2.42], [0, 1, 1.061, -2.088, 0.623, 0.793, 1, 2.39, 3.02], [1, 2, 1.524, -2.732, 0.373, 0.731, 1, 2.99, 3.58], [1, 2, 1.407, -2.57, 2.295, 0.552, -1, 3.03, 3.62], [2, 1, 1.042, -2.032, 0.115, 0.868, -1, 2.55, 3.25], [0, 0, 0.574, -0.866, 1.269, 0.811, -1, 1.6, 2.19], [1, 6, 1.349, -1.106, 0.69, 0.522, -1, 2.16, 2.71], [1, 6, 1.2, -1.06, 0.22, 0.697, -1, 2.23, 2.86], [0, -1, 0.0, 0.0, -1.81, 0.973, 1, 0.93, 1.65], [0, 9, -0.945, 0.231, -1.741, 0.699, 1, 1.62, 2.2], [1, 10, -1.634, 0.349, -1.032, 0.45, -1, 2.17, 2.71], [0, 9, -0.864, 0.211, -0.833, 0.672, 1, 1.67, 2.24], [2, 12, -1.362, -0.241, -0.329, 0.724, -1, 2.21, 2.85]],
      [[0, -1, 0.0, 0.0, -1.094, 1.36, -1, 0.69, 1.57], [0, 0, -1.209, -0.624, -0.648, 1.057, 1, 1.54, 2.27], [2, 1, -1.847, -1.466, -0.344, 1.142, -1, 2.24, 2.99], [1, 1, -1.681, -1.247, -1.545, 0.873, -1, 2.22, 2.95], [0, 0, -0.901, -0.465, -1.589, 0.7, -1, 1.56, 2.21], [2, 4, -1.601, -0.452, -1.199, 0.718, 1, 2.18, 2.76], [1, 4, -1.535, -0.453, -2.38, 0.464, 1, 2.35, 2.81], [0, -1, 0.0, 0.0, 0.865, 0.913, 1, 0.8, 1.56], [2, 7, 0.695, -0.592, 1.665, 0.567, 1, 1.53, 2.02], [2, 7, 0.543, -0.463, 0.115, 0.703, -1, 1.49, 2.09]],
      [[0, -1, 0.0, 0.0, 0.9, 0.963, -1, 0.62, 1.38], [0, 0, 0.755, -0.598, 0.676, 0.745, 1, 1.35, 1.91], [1, 1, 1.221, -1.18, 1.295, 0.638, -1, 1.88, 2.45], [2, 1, 1.164, -1.109, 0.115, 0.378, 1, 1.91, 2.42], [0, 0, 0.708, -0.562, 0.115, 0.624, 1, 1.53, 2.08], [2, 4, 0.78, -1.182, 0.879, 0.348, -1, 2.05, 2.5], [1, 4, 0.775, -1.141, 0.115, 0.344, 1, 2.11, 2.57], [0, -1, 0.0, 0.0, -1.311, 0.77, -1, 0.83, 1.41], [1, 7, -0.744, -0.198, -0.255, 0.721, -1, 1.38, 1.93], [1, 7, -0.648, -0.172, -2.38, 0.537, 1, 1.46, 2.03]],
      [[0, -1, 0.0, 0.0, -0.875, 1.177, 1, 0.7, 1.48], [0, 0, -0.904, -0.755, -1.021, 0.957, 1, 1.45, 2.14], [0, 1, -1.719, -1.255, -0.688, 0.623, 1, 2.11, 2.72], [2, 2, -2.115, -1.736, -0.115, 0.356, 1, 2.69, 3.17], [0, 1, -1.52, -1.133, -0.115, 0.487, 1, 2.08, 2.62], [1, 4, -1.576, -1.617, -0.115, 0.499, 1, 2.59, 3.1], [2, 4, -1.563, -1.502, -0.788, 0.33, 1, 2.6, 3.08], [0, 0, -0.771, -0.644, -0.115, 0.801, -1, 1.5, 2.16], [0, 7, -0.863, -1.44, -0.115, 0.669, 1, 2.13, 2.72], [1, 8, -0.939, -2.104, -0.115, 0.715, -1, 2.69, 3.31], [0, 7, -0.84, -1.243, -0.115, 0.55, -1, 2.07, 2.63], [1, 10, -0.903, -1.79, -0.413, 0.469, -1, 2.6, 3.1], [1, 10, -0.893, -1.701, -1.137, 0.477, 1, 2.64, 3.1], [0, -1, 0.0, 0.0, 1.296, 0.978, -1, 0.92, 1.68], [0, 13, 0.941, -0.265, 1.311, 0.659, -1, 1.65, 2.26], [1, 14, 1.578, -0.435, 0.806, 0.659, 1, 2.23, 2.77], [1, 14, 1.403, -0.388, 2.38, 0.565, -1, 2.29, 2.83], [2, 13, 0.69, -0.194, 0.115, 0.613, 1, 1.66, 2.19]],
      [[0, -1, 0.0, 0.0, 1.125, 1.001, 1, 0.55, 1.25], [0, 0, 0.903, -0.431, 1.221, 0.784, -1, 1.22, 1.93], [1, 1, 1.64, -0.7, 0.567, 0.807, -1, 1.9, 2.5], [1, 1, 1.542, -0.664, 1.865, 0.669, -1, 1.99, 2.62], [0, 0, 0.664, -0.317, 0.567, 0.481, 1, 1.16, 1.7], [1, 4, 0.923, -0.723, 0.67, 0.503, 1, 1.67, 2.14], [2, 4, 0.884, -0.663, 0.115, 0.393, -1, 1.72, 2.19], [0, -1, 0.0, 0.0, -0.568, 0.656, 1, 0.87, 1.4], [0, 7, -0.353, -0.553, -0.578, 0.461, -1, 1.37, 1.84], [2, 8, -0.605, -0.94, -0.361, 0.4, 1, 1.81, 2.3], [2, 8, -0.588, -0.914, -0.115, 0.379, 1, 1.97, 2.41], [1, 7, -0.306, -0.481, -0.115, 0.326, 1, 1.44, 1.91]],
      [[0, -1, 0.0, 0.0, -0.831, 1.337, -1, 0.65, 1.63], [0, 0, -0.988, -0.901, -0.887, 1.086, 1, 1.6, 2.45], [2, 1, -1.83, -1.587, -1.094, 0.989, -1, 2.42, 3.16], [2, 1, -1.656, -1.445, -0.115, 0.807, 1, 2.44, 3.03], [0, 0, -0.758, -0.691, -0.115, 0.81, -1, 1.59, 2.19], [1, 4, -0.851, -1.496, -0.115, 0.832, -1, 2.16, 2.75], [2, 4, -0.836, -1.367, -0.865, 0.581, -1, 2.16, 2.67], [0, -1, 0.0, 0.0, 0.835, 0.919, 1, 0.75, 1.38], [2, 7, 0.681, -0.617, 0.449, 0.813, 1, 1.35, 1.98], [1, 7, 0.642, -0.582, 1.157, 0.749, -1, 1.44, 2.1]],
      [[0, -1, 0.0, 0.0, 0.795, 0.995, -1, 0.59, 1.25], [0, 0, 0.71, -0.697, 1.021, 0.698, -1, 1.22, 1.82], [0, 1, 1.305, -1.061, 0.717, 0.506, -1, 1.79, 2.27], [1, 2, 1.614, -1.415, 0.115, 0.342, -1, 2.43, 2.93], [0, 1, 1.216, -1.006, 0.115, 0.46, -1, 1.88, 2.33], [1, 4, 1.269, -1.464, 0.115, 0.491, -1, 2.3, 2.76], [2, 4, 1.26, -1.387, 0.641, 0.319, -1, 2.45, 2.89], [0, 0, 0.591, -0.579, 0.174, 0.69, -1, 1.26, 1.93], [2, 7, 0.71, -1.259, 0.115, 0.658, 1, 1.9, 2.47]],
      [[0, -1, 0.0, 0.0, -1.057, 1.232, -1, 0.56, 1.49], [0, 0, -1.073, -0.606, -0.814, 1.044, -1, 1.46, 2.26], [2, 1, -1.832, -1.322, -1.686, 0.756, 1, 2.23, 2.93], [0, 0, -0.856, -0.483, -1.515, 0.785, -1, 1.48, 2.11], [2, 3, -1.639, -0.527, -1.49, 0.674, -1, 2.08, 2.67], [2, 3, -1.471, -0.518, -2.03, 0.582, 1, 2.17, 2.76], [0, -1, 0.0, 0.0, 1.01, 0.71, 1, 0.84, 1.42], [2, 6, 0.601, -0.378, 0.124, 0.642, 1, 1.39, 1.96], [1, 6, 0.462, -0.291, 2.38, 0.37, -1, 1.35, 1.79]],
      [[0, -1, 0.0, 0.0, 0.668, 1.464, -1, 0.65, 1.49], [0, 0, 0.907, -1.149, 0.306, 1.089, 1, 1.46, 2.19], [1, 1, 1.236, -2.187, 0.595, 1.185, -1, 2.16, 2.99], [1, 1, 1.152, -1.921, 0.115, 0.906, 1, 2.07, 2.81], [2, 0, 0.803, -1.017, 1.121, 1.091, 1, 1.58, 2.35]],
      [[0, -1, 0.0, 0.0, -0.405, 1.282, 1, 0.7, 1.67], [0, 0, -0.505, -1.179, -0.115, 1.064, 1, 1.64, 2.35], [2, 1, -0.627, -2.236, -0.553, 1.128, 1, 2.32, 3.07], [2, 1, -0.599, -1.986, -0.115, 0.705, -1, 2.36, 2.96], [0, 0, -0.418, -0.974, -1.497, 0.865, -1, 1.71, 2.4], [1, 4, -1.281, -1.038, -0.8, 0.787, 1, 2.38, 3.01], [2, 4, -1.164, -1.029, -1.87, 0.424, -1, 2.38, 2.9]],
    ],
    tip: [
      [[2, -1, 0.0, 0.0, 1.131, 0.991, -1, 0.62, 1.44], [2, -1, 0.0, 0.0, -0.525, 1.161, -1, 0.74, 1.51]],
      [[0, -1, 0.0, 0.0, -0.709, 1.442, -1, 0.67, 1.69], [1, 0, -0.939, -1.094, -0.998, 1.472, 1, 1.66, 2.67], [1, 0, -0.721, -0.841, -0.115, 0.559, 1, 1.55, 2.15]],
      [[0, -1, 0.0, 0.0, 1.012, 0.819, -1, 0.63, 1.29], [1, 0, 0.694, -0.434, 1.834, 0.55, -1, 1.26, 1.74], [2, -1, 0.0, 0.0, -1.242, 0.953, 1, 0.81, 1.53]],
      [[0, -1, 0.0, 0.0, 1.705, 1.286, 1, 0.68, 1.5], [2, 0, 1.275, 0.172, 1.484, 1.274, 1, 1.47, 2.26], [1, 0, 1.106, 0.149, 1.041, 1.075, 1, 1.49, 2.32], [1, -1, 0.0, 0.0, -0.635, 0.74, 1, 0.88, 1.47]],
    ],
  };

  // Hydros Prime, the side stage of the sea, and the Leviathan that waits at its end (rules/lane-sea.js, rules/lane-leviathan.js), both as their author asked. How its pieces hang together is in leviathan-rig.js.
  // The currents. `band`: how near the middle of one the ship has to be, in units; `rush`: what crossing it makes of its speed, one of these at random, never the same twice; `again`: seconds until it changes inside; `ease`: how fast it takes hold.
  // `long`, `amp`, `lean`: of those of the way. `v`: how fast they cross the hall of the boss, up or down, and `every`: seconds between two of them, in its second phase and in its third.
  const CURRENT = { band: 40, rush: [.16, .28, 2.3, 3], again: 1.3, long: [700, 1040], amp: [34, 58], lean: .05, v: 58, every: [2.5, 4.4],
    // As the author asked, now and then there is a way without them. `gap`: half of the opening that some have, and how much of its edges only looks like current; `side`: how near the ceiling or the floor go those that leave the other side free, in parts of the room.
    // In the hall: where the opening of each one is, from the middle of the screen, least and most, how much further than that of the last one, at most (`step`), and after how many of them there is a rest, and how long (`lull`).
    gap: [125, 60], side: [.2, .3], open: [-350, 60], step: 135, lull: [3, 5] };
  // `z`: units for each pixel of its sheet. `lift`: how far it raises its head to breathe, in radians. `mid`, `size`: the middle of what is seen of it, from that hinge, and its width and height. `hold`: where the hinge of its jaw is, from the middle of the screen, and `sway`, how much it rocks. `follow`: how fast it looks for the row of the ship. `range`: how far from the middle it goes.
  // `rest`: seconds between two of its moves, in its first phase and in its last one. `share`: life left when it changes phase. `eye`, `hinge`: radius of what can be hurt; the hinge, only with its mouth open more than `gape`, and there each blow counts `deep` times.
  const LEVIATHAN = {
    z: .6233, lift: .56, mid: [150, 30], size: [680, 330], hold: 30, sway: 34, follow: 84, range: 118, rest: [1.15, .8], share: [.58, .36], eye: 29, hinge: 31, gape: .61, deep: 2,
    turns: [['bite', 'bite', 'bubble'], [], ['bite', 'breath', 'bite']],
    // Its bite: how far it lunges, seconds in which it opens its mouth, stops looking for the ship (`lock`), gets there, holds and goes back. `half`: half the height of its mouth. What it leaves of the speed of the ship, and for how long.
    bite: { reach: 306, open: 1, lock: .74, out: .66, hold: .28, back: 1.43, half: 56, slow: .35, secs: 2 },
    // The bubble of time: its radius, how fast it goes after the ship, blows that it takes, seconds that it takes to come out and that it lives. Whoever it catches stays `secs` inside, with `crawl` of its speed and of its fire.
    bubble: { r: 40, v: [36, 46], hits: 10, load: 1.1, life: 20, secs: 4, crawl: .01 },
    // It leaves, crosses the screen to the left and comes back far behind, to the right: seconds in which it goes, that its row is announced and that its shadow takes; how fast it crosses, how long its body is, and in which rows: along the ceiling or along the floor, always with room for the ship on the other side.
    pass: { leave: 1.5, warn: 1.2, v: 560, far: 6.6, back: 1.7, long: 1330, rows: [-168, 160] },
    // Its breath: when the bubble that can save the ship comes out, when the light starts to go up its throat, when it lets go and when it ends. In real seconds: whoever goes in when the light starts is still inside at the end.
    breath: { bubble: 1, load: 4, fire: 6.4, end: 7.9, rest: 9 },
    // What falls from the ceiling, in its second phase and in its third.
    rubble: { every: [.44, .95], wait: .75, r: [17, 31], g: 560 },
    // How much the screen trembles: in its second phase, while it crosses, in its last phase and with its breath.
    quake: { far: 2.6, pass: 4.2, last: .9, breath: 5.5 },
  };

  // Written by scripts/leviathan.py from the author's package: how the Leviathan is put together, in the pixels of its sheet.
  // `pins`: of each piece, where its pin is, in its own picture, and how much that picture was reduced. `body`, `near`, `far`: the pieces in their order, each with the place of its pin. `local`: where the head and the two arms are pinned, and their scale. `eye`: in the picture of the head before it was reduced, as `skull`, its pin. `opening`, `rest`: how much the skull and the jaw turn when it opens its mouth. `spines`: of each piece that lights up, when, from 0 (the tail) to 1 (the crown), and where it shines the most: x and y from its pin, and how far.
  const LEVIATHAN_RIG = {
    pins: {"cabeza":[285.8,517.5,1.3333],"mandibula":[207.8,72.8,1.3333],"01-garganta":[98,310,1.0],"02-nuca":[234,276,1.0],"03-pecho":[228,195,1.0],"04-torax":[238,200,1.0],"05-cintura":[318,119,1.0],"06-vientre":[420,101,1.0],"07-pedunculo":[315,103,1.0],"08-curva":[154,112,1.0],"09-extremo":[134,95,1.0],"10-aleta-caudal":[121,311,1.0],"hombro":[243.6,150.6,1.6667],"antebrazo":[349.2,178.2,1.6667],"garra":[208.8,37.2,1.6667],"hombro-fondo":[148.7,84.8,2.381],"antebrazo-fondo":[266.7,58.0,2.381],"garra-fondo":[203.3,31.9,2.381],"10-aleta-caudal-luz":[51.8,245.8,1.25],"09-extremo-luz":[10.2,63.0,1.25],"08-curva-luz":[120.2,69.6,1.25],"07-pedunculo-luz":[249.0,61.4,1.25],"06-vientre-luz":[333.0,77.8,1.25],"05-cintura-luz":[105.4,78.2,1.25],"04-torax-luz":[-5.6,157.0,1.25],"03-pecho-luz":[-86.6,153.0,1.25],"02-nuca-luz":[36.2,216.8,1.25],"01-garganta-luz":[-19.6,245.0,1.25],"cabeza-luz":[156.8,517.5,1.3333]},
    body: [["01-garganta",231,312],["02-nuca",446,278],["03-pecho",636,345],["04-torax",773,524],["05-cintura",767,738],["06-vientre",556,890],["07-pedunculo",341,1029],["08-curva",185,1272],["09-extremo",270,1396],["10-aleta-caudal",438,1467]], near: [["hombro",458,248],["antebrazo",821,522],["garra",387,809]], far: [["hombro-fondo",1172,223],["antebrazo-fondo",1005,549],["garra-fondo",548,607]],
    local: {"head":[153,342,0.535],"near":[559,331,0.436],"far":[426,357,0.292]}, eye: [241,629], skull: [381,690], opening: [0.068,-0.62], rest: 0.32,
    spines: {"10-aleta-caudal":[0.0,[327,-217,143],[318,-16,121]],"09-extremo":[0.1,[116,-46,60]],"08-curva":[0.2,[-120,19,121]],"07-pedunculo":[0.3,[-258,-3,120],[-20,75,80]],"06-vientre":[0.4,[-271,-24,123],[-23,175,129]],"05-cintura":[0.5,[145,213,158],[-11,216,85]],"04-torax":[0.6,[191,31,152]],"03-pecho":[0.7,[287,-104,135]],"02-nuca":[0.8,[172,-179,127]],"01-garganta":[0.9,[137,-222,111]],"cabeza":[1.0,[90,-460,174],[381,-508,214],[540,-318,136]]},
  };

  // Written by scripts/honey.py from the author's kit: size, pivot and radius of the bulb of each piece, in pixels of its picture.
  const HONEY = {
    ambar: {"w":153,"h":286,"at":[78,211],"r":70},
    espiral: {"w":107,"h":301,"at":[52,243],"r":49},
    gema: {"w":162,"h":251,"at":[80,102],"r":73},
    doble: {"w":175,"h":299,"at":[36,229],"r":59},
    hilo: {"w":60,"h":297,"at":[30,252],"r":30},
    esfera: {"w":210,"h":201,"at":[105,104],"r":94},
    brote: {"w":248,"h":58,"at":[123,0],"r":0},
    estirada: {"w":249,"h":262,"at":[125,4],"r":0},
    panal: {"w":251,"h":227,"at":[122,117],"r":0},
    arco: {"w":204,"h":229,"at":[101,115],"r":0},
    astilla: {"w":192,"h":255,"at":[91,129],"r":0},
    cera: {"w":244,"h":219,"at":[120,111],"r":0},
    suelo: {"w":280,"h":159,"at":[139,147],"r":0},
    impacto: {"w":254,"h":243,"at":[131,145],"r":0},
    perlas: {"w":224,"h":126,"at":[123,84],"r":0},
    cubierta: {"w":301,"h":134,"at":[152,47],"r":0},
    obrera0: {"w":109,"h":106,"at":[54,72],"r":30},
    obrera1: {"w":109,"h":91,"at":[54,57],"r":30},
    obrera2: {"w":109,"h":68,"at":[54,34],"r":30},
    obrera3: {"w":109,"h":101,"at":[54,67],"r":30},
    exploradora0: {"w":109,"h":98,"at":[54,71],"r":30},
    exploradora1: {"w":109,"h":83,"at":[54,56],"r":30},
    exploradora2: {"w":109,"h":56,"at":[54,29],"r":30},
    exploradora3: {"w":109,"h":93,"at":[54,66],"r":30},
    guardiana0: {"w":110,"h":107,"at":[55,74],"r":30},
    guardiana1: {"w":110,"h":91,"at":[55,58],"r":30},
    guardiana2: {"w":110,"h":66,"at":[55,33],"r":30},
    guardiana3: {"w":110,"h":102,"at":[55,69],"r":30},
    recolectora0: {"w":109,"h":107,"at":[54,75],"r":30},
    recolectora1: {"w":109,"h":91,"at":[54,59],"r":30},
    recolectora2: {"w":109,"h":65,"at":[54,33],"r":30},
    recolectora3: {"w":109,"h":101,"at":[54,69],"r":30},
  };

  // Written by scripts/stalk.py from the author's connector: size of each piece, the point it turns on and, in the link, where the next piece begins, in pixels.
  const STALK_PIECES = {
    base: {"w":582,"h":298,"at":[319,81]},
    link: {"w":289,"h":203,"at":[175,175],"to":[172,55]},
    ball: {"w":189,"h":190,"at":[96,94]},
    dome: {"w":206,"h":133,"at":[133,104]},
    spike: {"w":382,"h":603,"at":[161,490]},
    back: {"w":159,"h":64,"at":[62,-10]},
  };

  // The connector of the honeycomb stage (rules/lane-stalks.js, draw/stalk-show.js): a root on the ground, links joined by balls and a spike. Its pieces, in stalk-frames.js.
  // `sizes`: units for each pixel of its picture, never enlarged, and the most and the least links of each size: how many, the room of the place says. `turn`: which size comes each time: most of them are small, and one out of ten is enormous. `free`: units left open when it stands straight.
  // `bury`: how much higher than its first joint the ground may be, at the edge of the screen. On a slope: `sole`, where the ground is in the picture of its root; `flat`, how uneven the slope may be, in its pixels; `steep`, how much, in radians;
  // `hollow`, the part of what is `under` it, at those depths, that may be empty. `grow`: seconds until it gets a link back; `wait`: while a blow cannot take another one.
  // `habits`: what they do in each stage. In the flesh and the lava they only grow, link by link, and go after the ship. In the honey there are two kinds, by turns: some draw back, like the sting of a scorpion, and strike at once where the ship was;
  // others go after it like those of the flesh, slower, and spit drops of honey. `v`: speed of the tip, in units a second. `far`: how much further than its own length it notices the ship. `sway`: how much and how fast it moves about at rest.
  // `sprout`: seconds for each link the first time that it grows, from `least` of them. `sting`: seconds that it is `coil`ed before the blow and how fast it draws `back`, how long before the blow the place is chosen (`lock`), the speed of the blow, how long it lasts (`dash`), what it stays out (`stay`) and what it `rest`s; `near`: how much further than its length it strikes.
  // `spit`: seconds between drops, what one takes to swell (`load`), its speed and radius, how far it is spat, and for how long it slows the ship.
  // `bend`: how far each joint turns, back and forth, in radians: the first one, the others and the spike. `pose`: how it stands at rest, as the author mounted it.
  // `skins`: the stages where it is drawn in other colours.
  const STALK = { skins: { '03': 'flesh', '06': 'lava' },
    sizes: [[.11, 9, 4], [.14, 8, 4], [.18, 7, 3], [.24, 6, 2], [.31, 5, 1]], turn: [1, 2, 0, 1, 4, 0, 2, 1, 3, 0], free: 62, bury: 24, sole: 245, flat: 150, steep: .35, hollow: .1, under: [8, 22, 36, 50, 66, 84], grow: 1.5, wait: .22, out: .4,
    habits: { '03': ['chase'], '06': ['chase'], '09': ['sting', 'spit'] }, v: { chase: 100, sting: 46, spit: 62 }, far: 210, sway: [.2, 2.2], sprout: .5, least: 1,
    sting: { coil: .85, back: 1150, lock: .12, v: 1700, dash: .32, stay: .3, rest: 1.1, near: 30, pose: { root: -0.55, low: -0.45, high: .8, spike: 1 } }, spit: { every: 2.8, load: .55, v: 165, r: 9, far: 430, secs: 1.6 },
    bend: { root: [-0.55, .7], link: [-0.5, .8], spike: [-0.6, 1] }, pose: { root: .08, link: .4, spike: .6 },
    // What can be touched, in pixels from the joint of each piece: x, y and radius. The spike follows its curve down to the tip.
    body: { link: [[-20, -45, 72], [-8, -100, 62]], spike: [[-22, -45, 74], [-45, -130, 58], [-72, -225, 44], [-88, -320, 32], [-82, -400, 20], [-70, -460, 9]], root: [[-30, 30, 78], [-30, 105, 120]] },
  };

  // Written by scripts/icicle.py from the author's icicles, in pixels: size, the point each one hangs from, how far down it comes and its solid strips from there to the tip.
  const ICE = {
    body0: {"w":112,"h":647,"at":[56,1],"long":642,"rows":[[-49,51],[-47,42],[-39,34],[-34,29],[-29,24],[-25,20],[-22,17],[-19,14],[-17,12],[-15,10],[-14,9],[-13,8],[-12,7],[-11,6],[-10,5],[-10,4],[-9,4],[-8,3],[-8,2],[-7,1],[-6,1],[-6,0],[-5,-1],[-4,-2]],"cuts":[[[-31,108],[-21,99],[-12,105],[-3,97],[7,106],[17,103],[26,111]],[[-16,236],[-12,232],[-7,237],[-3,232],[1,238],[6,236],[10,235]],[[-10,388],[-8,383],[-5,385],[-3,390],[-1,386],[2,385],[4,384]]]},
    bit0_0: {"w":112,"h":112,"at":[56,56],"off":[0,54]},
    bit0_1: {"w":57,"h":142,"at":[28,70],"off":[-3,168]},
    bit0_2: {"w":29,"h":160,"at":[14,80],"off":[-3,312]},
    bit0_3: {"w":17,"h":263,"at":[8,131],"off":[-3,514]},
    body1: {"w":230,"h":646,"at":[115,0],"long":642,"rows":[[-90,89],[-112,111],[-106,102],[-99,94],[-95,88],[-93,81],[-88,73],[-80,65],[-74,58],[-68,52],[-63,46],[-59,40],[-54,34],[-50,29],[-45,24],[-42,20],[-38,15],[-34,11],[-31,7],[-27,3],[-24,0],[-21,-4],[-18,-7],[-14,-10]],"cuts":[[[-88,183],[-61,195],[-34,177],[-8,149],[19,181],[46,159],[73,163]],[[-56,326],[-41,324],[-25,319],[-10,316],[5,320],[21,305],[36,327]],[[-33,479],[-26,480],[-19,477],[-12,474],[-5,476],[2,476],[9,478]]]},
    bit1_0: {"w":230,"h":196,"at":[114,97],"off":[-1,97]},
    bit1_1: {"w":161,"h":179,"at":[80,89],"off":[-4,238]},
    bit1_2: {"w":92,"h":177,"at":[46,88],"off":[-10,393]},
    bit1_3: {"w":43,"h":173,"at":[20,85],"off":[-12,558]},
    body2: {"w":181,"h":644,"at":[90,0],"long":640,"rows":[[-58,63],[-88,86],[-85,78],[-84,70],[-84,66],[-79,59],[-77,52],[-76,45],[-75,40],[-71,36],[-69,-15],[-67,-21],[-64,-25],[-62,-28],[-61,-30],[-59,-32],[-58,-34],[-56,-35],[-55,-37],[-53,-38],[-52,-39],[-50,-41],[-49,-42],[-47,-44]],"cuts":[[[-77,165],[-55,182],[-34,177],[-13,175],[9,171],[31,191],[52,167]],[[-66,324],[-51,339],[-35,327],[-19,318],[-4,317],[11,308],[27,321]],[[-56,479],[-53,479],[-50,476],[-47,478],[-43,475],[-40,475],[-37,476]]]},
    bit2_0: {"w":181,"h":192,"at":[90,95],"off":[0,95]},
    bit2_1: {"w":132,"h":175,"at":[66,87],"off":[-12,252]},
    bit2_2: {"w":44,"h":161,"at":[22,80],"off":[-44,400]},
    bit2_3: {"w":21,"h":169,"at":[10,84],"off":[-46,558]},
    bit2_4: {"w":31,"h":146,"at":[15,72],"off":[16,356]},
    chunk0: {"w":37,"h":44,"at":[19,22]},
    chunk1: {"w":34,"h":36,"at":[17,17]},
    chunk2: {"w":36,"h":48,"at":[21,19]},
    chunk3: {"w":32,"h":44,"at":[14,22]},
    shard0: {"w":11,"h":19,"at":[6,12]},
    shard1: {"w":13,"h":18,"at":[6,8]},
    shard2: {"w":12,"h":21,"at":[8,13]},
    shard3: {"w":11,"h":20,"at":[6,9]},
    shard4: {"w":13,"h":19,"at":[6,10]},
    shard5: {"w":18,"h":25,"at":[9,13]},
    shard6: {"w":11,"h":19,"at":[7,8]},
    shard7: {"w":15,"h":20,"at":[6,11]},
    shard8: {"w":14,"h":21,"at":[8,11]},
  };

  // Written by scripts/spine.py from the author's spines of lava rock: the same as icicle-frames.js.
  const SPINE = {
    body0: {"w":169,"h":673,"at":[84,11],"long":660,"rows":[[-4,81],[-67,74],[-77,71],[-75,65],[-70,50],[-55,49],[-48,51],[-47,46],[-43,43],[-46,33],[-46,32],[-42,28],[-37,30],[-35,31],[-34,26],[-37,23],[-34,17],[-26,14],[-21,14],[-19,12],[-20,8],[-15,7],[-13,3],[-7,-1]]},
    crack0_1: {"w":169,"h":673,"at":[84,11]},
    crack0_2: {"w":169,"h":673,"at":[84,11]},
    bit0_0: {"w":169,"h":157,"at":[84,78],"off":[0,68]},
    bit0_1: {"w":106,"h":131,"at":[53,66],"off":[0,200]},
    bit0_2: {"w":86,"h":132,"at":[44,66],"off":[-8,326]},
    bit0_3: {"w":72,"h":117,"at":[36,58],"off":[-4,442]},
    bit0_4: {"w":41,"h":154,"at":[20,77],"off":[-5,582]},
    crack0_3: {"w":169,"h":670,"at":[84,11]},
    body1: {"w":155,"h":654,"at":[78,11],"long":641,"rows":[[-8,73],[-46,69],[-73,64],[-68,55],[-68,55],[-61,55],[-60,49],[-60,32],[-66,26],[-71,20],[-64,20],[-50,28],[-41,30],[-29,39],[-29,41],[-23,39],[-27,23],[-29,16],[-36,6],[-32,5],[-23,1],[-19,4],[-7,7],[4,9]]},
    crack1_1: {"w":155,"h":654,"at":[78,11]},
    crack1_2: {"w":155,"h":654,"at":[78,11]},
    bit1_0: {"w":155,"h":149,"at":[78,75],"off":[0,64]},
    bit1_1: {"w":122,"h":144,"at":[60,72],"off":[-2,188]},
    bit1_2: {"w":104,"h":133,"at":[52,66],"off":[-21,320]},
    bit1_3: {"w":75,"h":130,"at":[38,65],"off":[7,440]},
    bit1_4: {"w":50,"h":133,"at":[25,66],"off":[-14,570]},
    crack1_3: {"w":155,"h":647,"at":[78,11]},
    body2: {"w":174,"h":662,"at":[88,10],"long":650,"rows":[[-6,83],[-54,81],[-84,72],[-79,71],[-77,69],[-76,53],[-71,48],[-54,49],[-49,50],[-48,45],[-45,46],[-45,50],[-50,46],[-46,10],[-42,5],[-42,6],[-37,1],[-39,-2],[-33,-2],[-32,-4],[-28,-8],[-26,-10],[-23,-13],[-21,-14]]},
    crack2_1: {"w":174,"h":662,"at":[88,10]},
    crack2_2: {"w":174,"h":662,"at":[88,10]},
    bit2_0: {"w":174,"h":188,"at":[87,94],"off":[-1,84]},
    bit2_1: {"w":113,"h":135,"at":[56,68],"off":[-2,230]},
    bit2_2: {"w":105,"h":171,"at":[52,86],"off":[0,366]},
    bit2_3: {"w":28,"h":101,"at":[14,51],"off":[32,456]},
    bit2_4: {"w":48,"h":203,"at":[24,101],"off":[-17,554]},
    crack2_3: {"w":174,"h":666,"at":[88,10]},
    chunk0: {"w":25,"h":29,"at":[13,14]},
    chunk1: {"w":26,"h":25,"at":[12,12]},
    chunk2: {"w":23,"h":25,"at":[12,13]},
    chunk3: {"w":24,"h":20,"at":[12,9]},
    shard0: {"w":23,"h":23,"at":[10,12]},
    shard1: {"w":19,"h":19,"at":[10,10]},
    shard2: {"w":17,"h":22,"at":[8,10]},
    shard3: {"w":15,"h":24,"at":[8,11]},
    shard4: {"w":20,"h":17,"at":[10,9]},
    shard5: {"w":18,"h":16,"at":[9,7]},
    shard6: {"w":16,"h":14,"at":[7,6]},
    shard7: {"w":13,"h":14,"at":[6,7]},
    shard8: {"w":12,"h":13,"at":[6,7]},
  };

  // What hangs from the ceiling and breaks (rules/lane-ice.js, draw/ice-show.js): the icicles of the ice stage and the spines of rock of the lava stage, that behave the same. Their pieces, in icicle-frames.js and spine-frames.js.
  // `skins`: which of the two each stage has, by its look.
  // `share`: how far down each one comes, in parts of the room there, by turns; `k`: least and most units for each pixel of its picture; `free`: units left under its tip. `bury`: how much of its upper end is behind the rock, as the author asked, and `holes`: how much of that the rock may leave to be seen.
  // `walls`: how many shut the way in each stage, in the narrow places, with `shut` units under their tip (less than none: it goes behind the ground): the only way on is through them. They never fall by themselves.
  // `near`: how far ahead of the ship, least and most, the others stir. `fates`: what becomes of each four of them, in any order: it falls, it only trembles and lets some rubble go, or nothing (`stay`). `warn`: seconds that it trembles, while small splinters fall that do no harm; `g`, `top`: how it falls.
  // `cracks`: the parts of its strength at which its drawing breaks a little more; with none left, each piece falls on its own. `lag`: seconds between one piece and the next, from the tip up.
  const HANG = { ice: ICE, lava: SPINE, crystal: ICE, rock: SPINE }; // the last two, the same in other colours (scripts/dress.py)
  const ICICLE = { skins: { '02': 'rock', '04': 'crystal', '05': 'ice', '06': 'lava' }, share: [.36, .62, .47, .72, .3, .55], k: [.146, .35], free: 78, bury: .12, holes: .04, walls: { ice: 5, lava: 3, crystal: 4, rock: 4 }, shut: -6, wide: .5, near: [80, 210], fates: ['fall', 'fall', 'scare', 'stay'], warn: 1, g: 620, top: 470, cracks: [.8, .5, .25], lag: .07 };

  // Written by scripts/tooth.py from the author's teeth, in pixels: size, tip, length and solid strips from the tip down.
  const TEETH = {
    tooth0: {"w":140,"h":812,"at":[48,0],"long":812,"rows":[[80,89],[64,81],[50,73],[38,66],[28,59],[18,53],[12,48],[1,43],[-5,40],[-12,36],[-18,32],[-23,30],[-27,28],[-29,27],[-35,26],[-37,25],[-41,25],[-43,25],[-45,27],[-44,28],[-45,31],[-45,34],[-45,38],[-47,44]]},
    tooth1: {"w":190,"h":649,"at":[89,0],"long":649,"rows":[[83,100],[62,93],[46,87],[33,80],[15,75],[2,71],[-9,67],[-21,61],[-31,59],[-40,58],[-44,55],[-48,54],[-63,55],[-68,51],[-71,56],[-76,56],[-80,56],[-83,58],[-85,60],[-81,63],[-89,67],[-88,71],[-87,77],[-87,88]]},
  };

  // Written by scripts/bloom.py from the author's animations, in pixels.
  const ROOTS = {
    root0: {"w":236,"h":162,"at":[113,130],"tall":130,"rows":[[34,43],[28,41],[23,37],[18,37],[13,35],[8,33],[5,31],[0,29],[-4,27],[-8,25],[-27,26],[-28,29],[-28,41],[-29,41],[-32,42],[-35,45],[-43,45],[-45,45],[-45,45],[-45,45],[-45,45],[-45,45],[-45,45],[-45,45]]},
    root1: {"w":225,"h":220,"at":[108,189],"tall":189,"rows":[[18,25],[15,25],[9,24],[4,22],[0,23],[-3,24],[-6,24],[-9,23],[-10,23],[-13,25],[-16,27],[-18,27],[-18,27],[-18,31],[-21,41],[-25,39],[-37,39],[-37,44],[-37,45],[-45,45],[-45,45],[-45,45],[-45,45],[-45,45]]},
    root2: {"w":224,"h":303,"at":[108,272],"tall":272,"rows":[[6,12],[3,13],[0,15],[-2,17],[-5,19],[-7,20],[-8,20],[-10,22],[-11,24],[-13,26],[-14,26],[-16,28],[-17,29],[-16,31],[-19,44],[-23,41],[-27,40],[-36,37],[-30,39],[-32,45],[-43,45],[-45,45],[-45,45],[-45,45]]},
    root3: {"w":217,"h":483,"at":[101,452],"tall":452,"rows":[[1,9],[-3,10],[-5,13],[-6,14],[-9,15],[-9,16],[-10,20],[-12,22],[-13,24],[-13,23],[-14,25],[-15,26],[-15,26],[-17,30],[-19,42],[-23,38],[-37,39],[-37,35],[-30,38],[-29,39],[-31,45],[-42,45],[-45,45],[-45,45]]},
    root4: {"w":236,"h":573,"at":[113,541],"tall":541,"rows":[[-1,8],[-4,10],[-6,16],[-8,16],[-12,18],[-13,19],[-14,22],[-15,24],[-16,25],[-16,26],[-18,28],[-19,29],[-18,30],[-22,45],[-27,44],[-27,41],[-40,40],[-37,37],[-30,38],[-29,42],[-31,45],[-40,45],[-45,45],[-45,45]]},
    root5: {"w":235,"h":569,"at":[112,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,16],[-8,16],[-12,18],[-13,19],[-14,21],[-15,24],[-18,25],[-16,26],[-23,29],[-19,29],[-24,30],[-25,45],[-29,44],[-26,41],[-40,40],[-37,37],[-30,41],[-29,44],[-34,45],[-42,45],[-45,45],[-45,45]]},
    root6: {"w":235,"h":569,"at":[112,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,16],[-8,16],[-12,18],[-13,19],[-14,22],[-15,24],[-25,25],[-16,32],[-25,34],[-19,30],[-25,30],[-26,45],[-29,44],[-26,41],[-40,40],[-37,37],[-30,40],[-29,44],[-36,45],[-42,45],[-45,45],[-45,45]]},
    root7: {"w":235,"h":569,"at":[112,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,16],[-8,16],[-12,20],[-13,24],[-14,27],[-15,24],[-25,25],[-17,32],[-25,34],[-19,29],[-25,30],[-27,45],[-29,45],[-26,45],[-40,40],[-37,37],[-30,40],[-29,45],[-36,45],[-42,45],[-45,45],[-45,45]]},
    root8: {"w":235,"h":569,"at":[112,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,16],[-8,16],[-12,20],[-13,24],[-14,27],[-15,24],[-25,25],[-16,32],[-25,34],[-19,29],[-24,30],[-26,45],[-29,45],[-26,45],[-40,40],[-37,37],[-30,40],[-29,44],[-36,45],[-42,45],[-45,45],[-45,45]]},
    root9: {"w":235,"h":569,"at":[112,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,16],[-13,16],[-13,21],[-13,24],[-14,28],[-15,24],[-25,25],[-35,32],[-35,40],[-19,29],[-45,30],[-45,45],[-34,44],[-26,45],[-40,40],[-37,37],[-30,40],[-29,44],[-36,45],[-42,45],[-45,45],[-45,45]]},
    root10: {"w":235,"h":569,"at":[112,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,16],[-13,16],[-13,22],[-13,24],[-14,28],[-15,24],[-25,25],[-17,32],[-25,35],[-19,29],[-45,30],[-45,45],[-38,44],[-26,41],[-40,40],[-37,37],[-30,40],[-29,44],[-36,45],[-42,45],[-45,45],[-45,45]]},
    root11: {"w":236,"h":569,"at":[113,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,15],[-13,16],[-13,23],[-13,24],[-14,28],[-43,24],[-25,25],[-17,45],[-25,34],[-19,29],[-45,30],[-45,44],[-29,44],[-26,41],[-40,40],[-37,37],[-30,41],[-29,44],[-36,45],[-42,45],[-45,45],[-45,45]]},
    root12: {"w":236,"h":569,"at":[113,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,15],[-13,16],[-13,21],[-13,24],[-14,28],[-43,24],[-25,25],[-37,31],[-37,34],[-19,29],[-45,30],[-45,45],[-29,44],[-26,41],[-40,40],[-37,37],[-30,40],[-29,44],[-36,45],[-42,45],[-45,45],[-45,45]]},
    root13: {"w":235,"h":569,"at":[112,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,15],[-14,16],[-14,21],[-13,24],[-14,28],[-43,24],[-25,25],[-37,45],[-37,34],[-19,29],[-45,30],[-45,45],[-37,44],[-26,41],[-40,40],[-37,37],[-30,41],[-29,44],[-36,45],[-41,45],[-45,45],[-45,45]]},
    root14: {"w":236,"h":569,"at":[113,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,15],[-30,16],[-14,21],[-13,24],[-14,28],[-44,26],[-25,25],[-16,45],[-24,45],[-19,29],[-45,30],[-45,44],[-28,44],[-26,41],[-40,40],[-37,37],[-30,40],[-29,44],[-36,45],[-41,45],[-45,45],[-45,45]]},
    root15: {"w":236,"h":569,"at":[113,537],"tall":537,"rows":[[-1,8],[-4,10],[-6,15],[-30,16],[-14,21],[-13,24],[-14,28],[-44,26],[-25,25],[-17,45],[-24,45],[-19,29],[-24,30],[-27,44],[-29,44],[-26,41],[-40,40],[-37,37],[-30,40],[-29,44],[-36,45],[-41,45],[-45,45],[-45,45]]},
  };
  const COLUMNS = {
    col1: {"at":[14,15]},
    col2: {"at":[19,27]},
    col3: {"at":[26,37]},
    col4: {"at":[35,48]},
    col5: {"at":[41,50]},
    col6: {"at":[51,59]},
    col7: {"at":[61,68]},
    col8: {"at":[71,79]},
    col9: {"at":[75,83]},
    col10: {"at":[75,95]},
    col11: {"at":[80,128]},
    col12: {"at":[84,155]},
    col13: {"at":[88,181]},
    col14: {"at":[89,204]},
    col15: {"at":[92,225]},
    col16: {"at":[95,258]},
    col17: {"at":[98,295]},
    col18: {"at":[98,315]},
    col19: {"at":[98,284]},
    col20: {"at":[97,281]},
    col21: {"at":[86,267]},
    col22: {"at":[86,273]},
    col23: {"at":[89,266]},
    col24: {"at":[87,266]},
    col25: {"at":[84,275]},
    col26: {"at":[84,273]},
    col27: {"at":[83,268]},
    col28: {"at":[79,268]},
    col29: {"at":[79,268]},
  };

  // The teeth of the flesh stage (rules/lane-teeth.js, draw/tooth-show.js): rows of them, like a mouth, from behind the ground, that hides where they begin.
  // `n` teeth in each mouth, or some of `few` where so many do not fit, `step` apart, one from below and the next from above; closed, each one reaches almost to the other side (`gap`). `k`: most units for each pixel of its picture. Mouths are open or closed by turns.
  // Closed: they are up. When one has taken as much as it holds (FLIERS, in lane.js) it goes down in `sink` seconds, to a part `left` of its height; it stays there `low`, trembles `warn`, and shuts at once, in `snap`.
  // Open: only their tips are seen (`rest`). Each one trembles when the ship is `near` from it, and shuts `trap` seconds later: the ship has time to leave it behind if it does not stop.
  const TOOTH = { n: 8, few: [6, 5], step: 62, gap: 34, spare: 40, wide: 168, k: .5, holes: .08, sink: .28, low: 3, warn: .8, snap: .08, left: .1, rest: .17, near: 45, trap: 1 };
  // What the boss of the garden makes come out is a root: a stump, turned like the ground up to `tilt`, that goes behind it and `sunk` in it, so that it hides the feet; and a spike of wood that comes out of it. They are never out of sight: down, the stump is left.
  // `poses`: its pictures (ROOTS) while it grows; and then `vines` more of them, `fps` each second. `rough`: how uneven the ground may be under it. `half`: half of its base, in pixels of the picture.
  const ROOT = { k: [.38, .95], tilt: .3, rough: 135, sunk: 20, half: 78, left: .23, rest: .23, poses: [0, 1, 2, 3, 4], vines: 11, fps: 10 };
  const ROWS = { '03': 'tooth', '07': 'root' };
  // The columns of energy of the temple (rules/lane-columns.js): three in each place, one after the other, from the floor and from the ceiling. The ground shines during `warn`, the column comes out at once (`rise`), stays (`hold`) and goes out (`fall`).
  // `share`: how much of the way it takes, least and most; `free`: room that it always leaves; `half`: half its width.
  const COLUMN = { period: 4.6, warn: 1.15, rise: .14, hold: 1.05, fall: .35, gap: 118, share: [.55, .74], free: 92, half: 13 };

  // The obstacles of the Slipstream in the normal maps (rules/snares.js): how many of each has a region, by its name, and the stage whose look and habits they take (`look`, art of THEMES).
  // `row`: a single row of teeth along the whole way (data/throat.js). `teeth`: mouths of teeth or of roots; `stalks`: tentacles; `icicles`: of ice or of lava rock; `columns`: places with three columns of energy.
  const SNARES = {
    eater: { look: '03', teeth: 5, stalks: 7 }, maw: { look: '03', teeth: 6, stalks: 9 }, garden: { look: '07', teeth: 6 }, hive: { look: '09', stalks: 10 }, cradle: { look: '09', stalks: 4 },
    forge: { look: '06', icicles: 12, stalks: 6 }, hollow: { look: '05', icicles: 20 }, temple: { look: '08', columns: 8 }, throat: { look: '03', row: true },
  };
  // `mouth`: teeth and roots in each one, how far apart, and the least and the most room between the floor and the ceiling, in units. `clip`: how deep in the ground they are still drawn, so that they do not come out on the other side of a thin wall.
  // `reopen`: seconds that a mouth that shut on the ship stays so, and `away`, how far the ship has to be for it to open again: nobody is left inside. `far`: from where they move. `heal`: seconds until what fell hangs again, out of sight.
  // `grab`: the part of the hull that goes when one of them catches the ship (the shield stops some of it): a heavy blow, as those of the bosses. `rest`: seconds until one can catch it again, time to get out. `shut`: for how long after it closes a tooth still counts as closing. `dmg`: touching one that is still, as a beam. `clear`: tiles left free round the start, the doors, the turrets and the prizes. `turn`: how far past its root the ship goes before a tentacle turns round.
  // `pace`: the clock of all of them goes at that of the ship, so that whoever goes through an open mouth without stopping is not bitten, however slow the ship is: a tooth lets it go `full` units from the moment it trembles. `least`: the least pace they are held back to. Honey does not count.
  // `wake`: they do not always act. What `share` of the times, by turns that nobody can guess (a bag with `bag` of them), a mouth shuts, a tentacle goes for the ship or a place lights its columns; it is decided again when the ship has been farther than `away` for `secs`. Icicles have their own fates (data/icicles.js), and a mouth that begins shut is always there.
  // In the Slipstream, tentacles nearer than `near` to the next one make a group, and a group of `many` always acts; a loose one, only that share of the times. The mouths, rows of teeth together, always do, and so do those of the bosses and all that goes by a rhythm.
  const SNARE = { pace: { full: 112, least: .4 }, wake: { share: .5, bag: 4, away: { tooth: 240, stalk: 430 }, secs: 4, near: 520, many: 3 }, mouth: { n: [6, 4], tooth: 62, root: 88, room: [165, 420] }, clip: 30, reopen: 4, away: 150, far: 260, heal: 30, grab: .25, rest: 2.5, shut: .3, dmg: [15, 4], clear: 7, stalkRoom: 190, iceRoom: 170, columnRoom: 190 };

  // The shots of the common enemies that do something else than go straight (rules/shots.js). In units and seconds.
  // `seek`: it goes after the ship, turning `turn` radians a second, until its `life` ends, and then straight on; the walls, the ceiling and the floor break it, and so does any shot. `most`: how many at once.
  // `zig`: it goes in a zigzag: `wide`, how far it leans to each side, in radians, and `beat`, how long each leg is. `wait`: it stops in the air, and at `go` it leaves for where the ship is, at `after`.
  // `split`: at `at` it opens in `n`. `mine`: what is left behind: how many may be there, from how near it wakes up, how long it blinks, and in how many it bursts.
  const SHOT = {
    seek: { v: 132, turn: 1.75, life: 3.8, r: 5.5, most: 7 }, zig: { v: 178, r: 4.5, wide: .82, beat: .27 }, wait: { v: 270, r: 5, brake: 3.6, go: 1.15, after: 285 }, split: { v: 150, r: 6.5, at: .85, n: 5, fan: .3, after: 170 },
    mine: { most: 9, near: 92, blink: .6, n: 7, v: 118, r: 4 },
  };

  // The charged shot of each ship in the Slipstream: hold the fire button, let go, and it leaves. None is the same as another.
  // Each one is a list of parts, that rules/lane-shots.js fires:
  //   `n`: how many. `fan`: angle they open, `rows`: distance between them, `ring`: all around. `beat`: seconds between one and the next. `from`: 'roof', 'floor' or 'sides', instead of the nose.
  //   `dmg`: part of LANE.wave.dmg that each one deals. `r`: size. `v`: speed. `look`: crescent, orb, comet or blade. `tone`: its light.
  //   `home`: turns towards enemies. `sway`: goes up and down. `back`: comes back. `grow`: gets larger. `slow`: brakes. `life`: seconds, and `pop`: what it bursts into then, or when it hits. `drag`: pulls enemies in.
  //   `beam`: a ray that stays lit: its seconds; `rows` and `sweep` move it. `breath`: it looks like the breath of the Leviathan (draw/umbra-show.js).
  //   `heal`: part of the hull. `safe`: seconds untouchable. `mend`: seconds taken off the wait for the shield. `clear`: erases every bullet.
  const s = (name, text, ...parts) => ({ name, text, parts }), c = (n, dmg, o = {}) => ({ n, dmg, v: 540, r: 10, look: 'comet', tone: 'cyan', ...o });
  const CHARGED = {
    vanguard: s('Wave Cannon', 'One great wave that goes through everything', c(1, 1, { r: 34, look: 'crescent' })),
    skarrh: s('Crimson Salvo', 'Five heavy rounds in a fan', c(5, .36, { fan: .7, r: 14, tone: 'gold' })),
    bastion: s('Battering Wall', 'A slow wall of light that erases shots', c(3, .5, { rows: 46, v: 260, r: 26, look: 'crescent', tone: 'gold' })),
    phantom: s('Ghost Step', 'Two seconds untouchable, and a lance', c(1, 1, { v: 900, r: 14, tone: 'green' }), { safe: 2 }),
    solaris: s('Sunspot', 'A sun that swells until it bursts', c(1, .5, { v: 210, r: 16, grow: 34, look: 'orb', tone: 'orange', life: 1.1, pop: c(10, .2, { ring: true, tone: 'orange' }) })),
    weaver: s('Abyss Seed', 'A dark seed that drags enemies in', c(1, 1, { v: 170, r: 24, look: 'orb', tone: 'violet', drag: 150, life: 1.7, pop: c(6, .15, { ring: true, tone: 'violet' }) })),
    prism: s('Split Spectrum', 'A bolt that breaks into seven', c(1, .4, { r: 16, tone: 'violet', life: .3, pop: c(7, .22, { fan: 1.1, tone: 'rose' }) })),
    tempest: s('Thunder Row', 'Lightning falls ahead, column by column', c(6, .5, { from: 'roof', beat: .08, v: 900, r: 13 })),
    ironbore: s('Siege Drill', 'A drill that grinds through walls and hulls', c(1, .4, { v: 240, r: 24, look: 'blade', tone: 'orange', again: .2, bore: true })),
    bloom: s('Seed Burst', 'Seeds all around, and a little repair', c(12, .5, { ring: true, v: 360, tone: 'gold' }), { heal: .06 }),
    ouroboros: s('Closed Circle', 'A ring that goes out and comes back', c(1, .7, { r: 30, look: 'blade', tone: 'violet', back: 420, again: 1.2 })),
    bulwark: s('Fighter Wing', 'Six guided fighters leave at once', c(6, .3, { rows: 18, v: 330, home: 5, tone: 'orange' })),
    eclipse: s('Blackout', 'Every enemy shot goes dark', c(1, 1, { r: 26, look: 'crescent', tone: 'violet' }), { clear: true }),
    cryos: s('Glacier Lance', 'Three splinters that shatter where they hit', c(3, .3, { fan: .2, pierce: 0, life: 1, pop: c(5, .1, { ring: true, v: 300 }) })),
    seraph: s('Feather Storm', 'Ten feathers of light that seek', c(10, .15, { fan: 2.4, v: 380, home: 6, r: 7, tone: 'gold' })),
    ronin: s('Iaido', 'One cut across the whole screen, at once', c(1, 1.1, { v: 1400, r: 20, look: 'blade', tone: 'rose' })),
    devourer: s('Emerald Torrent', 'A wide beam that burns for a second', { beam: 1.1, w: 26, dmg: 1.5, tone: 'green' }),
    scrap: s('Scrap Shot', 'A handful of hot iron', c(14, .16, { fan: 1, v: 480, r: 7, scatter: true, tone: 'orange' })),
    magma: s('Lava Bombs', 'Three bombs that burst in fire', c(3, .3, { fan: .9, v: 330, r: 15, look: 'orb', tone: 'orange', life: .7, pop: c(6, .13, { ring: true, v: 260, tone: 'orange' }) })),
    hive: s('Wasp Cloud', 'A cloud of wasps, one after another', c(12, .09, { beat: .05, v: 300, home: 7, r: 6, scatter: true, fan: 1.8, tone: 'gold' })),
    leviatan: s('Deep Chord', 'Four waves of sound that grow', c(4, .36, { beat: .16, v: 400, r: 12, grow: 40, look: 'crescent' })),
    singularity: s('Event Horizon', 'Two black suns that pull and collapse', c(2, .6, { rows: 90, v: 200, r: 20, look: 'orb', tone: 'rose', drag: 110, life: 1.5, pop: c(4, .15, { ring: true, tone: 'rose' }) })),
    railgun: s('Hypervelocity Slug', 'The hardest single shot of the fleet', c(1, 1.5, { v: 1500, r: 11, bore: true })),
    mantis: s('Twin Scythes', 'Two blades that open and close', c(2, .6, { rows: 26, r: 22, look: 'blade', sway: 210, tone: 'green' })),
    chronos: s('Second Hand', 'The same shot, three times', c(3, .42, { beat: .3, r: 20, look: 'crescent', tone: 'gold' })),
    helios: s('Solar Arc', 'Flares from the floor and from the ceiling', c(4, .3, { from: 'sides', v: 620, r: 16, tone: 'gold' }), c(1, .3, { r: 16, tone: 'gold' })),
    prismatic: s('Triple Prism', 'Three beams side by side', { beam: .8, w: 10, rows: 40, n: 3, dmg: .55, tone: 'rose' }),
    ark: s('Root Volley', 'Roots that climb from the floor', c(7, .5, { from: 'floor', beat: .07, v: 520, r: 13, tone: 'green' }), { heal: .04 }),
    claw: s('Grab and Throw', 'A heavy claw that comes back', c(2, .45, { rows: 30, r: 22, look: 'blade', tone: 'orange', back: 430, again: 1 })),
    angler: s('Lantern', 'A lure that enemies cannot leave', c(1, .3, { v: 130, r: 18, look: 'orb', tone: 'cyan', drag: 190, again: .25, life: 2.2 })),
    nautilus: s('Ink Jet', 'Ink that erases shots, then eight arms', c(8, .22, { fan: 1.5, sway: 120, v: 420, tone: 'violet' }), { clear: true }),
    obelisk: s('Falling Verdict', 'Three columns fall one by one', c(3, .7, { from: 'roof', beat: .22, v: 1100, r: 24, look: 'crescent', tone: 'gold' })),
    orrery: s('Planet Fall', 'Five planets in a row', c(5, .32, { beat: .11, v: 460, r: 17, look: 'orb', sway: 90, tone: 'gold' })),
    loco: s('Runaway Boiler', 'A charge that hits like a train', c(7, .22, { beat: .06, v: 760, r: 16, look: 'orb', tone: 'orange' }), { safe: 1 }),
    crane: s('Paper Cranes', 'Four folded blades that go and return', c(4, .3, { fan: .9, r: 13, look: 'blade', tone: 'gold', back: 430, again: 1 })),
    legion: s('Eight as One', 'Eight bolts that join ahead', c(8, .22, { rows: 24, v: 560, r: 8, meet: true, tone: 'violet' })),
    diamond: s('Seven Facets', 'Six rays of every color', ...['rose', 'orange', 'gold', 'green', 'cyan', 'violet'].map((tone, i) => c(1, .3, { tone, v: 820, r: 12, tilt: (i - 2.5) * .1 }))),
    bathy: s('Depth Charge', 'It sinks into the ranks and goes off', c(1, .5, { v: 300, r: 20, look: 'orb', pierce: 0, life: 1, pop: c(14, .17, { ring: true, v: 300 }) })),
    nacre: s('Broken Necklace', 'Nine pearls, and the shield comes sooner', c(9, .2, { beat: .05, sway: 150, v: 480, r: 9, look: 'orb', tone: 'rose' }), { mend: 20 }),
    arsenal: s('Full Payload', 'Fourteen missiles', c(14, .1, { fan: 2, beat: .03, v: 260, home: 5, r: 8, tone: 'orange' })),
    icebreaker: s('Icebreaker', 'A bow wave that breaks walls and ranks', c(1, .9, { v: 330, r: 22, grow: 26, look: 'crescent', bore: true })),
    corsair: s('Both Sides', 'Volleys ahead and behind', c(4, .4, { fan: .4, r: 12, tone: 'orange' }), c(4, .4, { fan: .4, r: 12, tone: 'orange', tilt: Math.PI })),
    biodome: s('Pollen', 'A slow cloud that eats whatever enters', c(9, .1, { fan: 1.4, v: 250, slow: .6, r: 20, look: 'orb', tone: 'green', again: .4, life: 2 }), { heal: .05 }),
    dynamo: s('Coil Discharge', 'A beam that sweeps up and down', { beam: 1, w: 12, dmg: 2.2, sweep: 60, tone: 'cyan' }),
    obsidian: s('Glass Volcano', 'Hot stone leaps from the floor', c(9, .24, { from: 'floor', beat: .04, v: 460, r: 11, scatter: true, tone: 'orange' })),
    ribbon: s('Crossed Ribbons', 'Two lights that cross without end', c(2, .24, { sway: 260, v: 300, r: 17, look: 'orb', tone: 'violet', again: .3 })),
    comet: s('Falling Star', 'A star with a tail of sparks', c(1, .8, { v: 700, r: 24, look: 'orb' }), c(8, .1, { beat: .04, v: 520, fan: .5, scatter: true, r: 6, tone: 'gold' })),
    triplane: s('Red Spin', 'A spin with every gun open', c(16, .55, { ring: true, beat: .03, v: 560, r: 8, tone: 'rose' }), { safe: .8 }),
    raven: s('Murder', 'Six black feathers, one for each prey', c(6, .24, { ring: true, v: 420, home: 9, r: 9, look: 'blade', tone: 'violet' })),
    grappler: s('Demolition Swing', 'A ball that crushes all it touches', c(1, .5, { v: 250, r: 30, look: 'orb', tone: 'orange', sway: 170, again: .25, bore: true })),
    dragonfly: s('Wing Gust', 'Wind that throws shots away', c(5, .24, { rows: 34, v: 620, r: 17, look: 'crescent', tone: 'green' }), { clear: true }),
    lancer: s('Needle Ray', 'A thin beam that reaches the end', { beam: 1.4, w: 8, dmg: 1.7, tone: 'gold' }),
    rocket: s('Second Stage', 'One huge rocket', c(1, .8, { v: 120, rush: 900, r: 20, tone: 'orange', pierce: 0, life: 1.4, pop: c(12, .16, { ring: true, tone: 'orange' }) })),
    mercy: s('Healing Pulse', 'A mild wave that repairs an eighth of the hull', c(1, .5, { r: 28, look: 'crescent', tone: 'green' }), { heal: .125 }),
    eagle: s('Sun Talons', 'Five eagles in formation', c(5, .32, { wedge: 24, v: 640, r: 13, tone: 'gold' })),
    racer: s('Afterburner', 'Three bolts too fast to see', c(3, .42, { beat: .07, v: 1300, r: 12, tone: 'rose' }), { safe: .6 }),
    ninth: s('Gate Drop', 'Two gates of light close ahead', c(2, .55, { from: 'sides', v: 900, r: 26, look: 'crescent', tone: 'green' }), c(2, .2, { rows: 60, v: 300, r: 22, look: 'crescent', tone: 'gold' })),
    breaker: s('Falling Quarry', 'Hot boulders that break walls', c(5, .28, { fan: .8, v: 340, r: 18, look: 'orb', tone: 'orange', bore: true, scatter: true })),
    systole: s('Throat Ray', 'A wide red ray that sweeps', { beam: 1.2, w: 22, dmg: 2, sweep: 90, tone: 'rose' }),
    vespera: s('Kaleidoscope', 'Light that bounces from wall to wall', c(9, .2, { fan: 1.9, v: 520, r: 9, tone: 'violet', bounce: true, life: 2.2 })),
    boreal: s('Spear Rain', 'Eight spears of ice from the roof', c(8, .32, { from: 'roof', beat: .05, v: 980, r: 11 })),
    caldera: s('Pyroclast', 'Fire that rolls ahead and swells', c(5, .24, { fan: .5, v: 280, r: 16, grow: 22, look: 'orb', tone: 'orange', again: .4, life: 1.6 })),
    dionaea: s('Three Mouths', 'Three bites that drag and return', c(3, .4, { fan: .7, v: 420, r: 20, look: 'blade', tone: 'green', back: 430, again: .8, drag: 60 }), { heal: .03 }),
    meridian: s('Noon', 'A ray at its highest, and the hours around it', { beam: .7, w: 16, dmg: .9, tone: 'gold' }, c(12, .14, { ring: true, v: 480, tone: 'gold' })),
    wasp: s('Stinger', 'One great sting and its court', c(1, .7, { v: 900, r: 16, look: 'blade', tone: 'gold' }), c(8, .08, { fan: 1.6, v: 320, home: 7, r: 6, tone: 'gold' })),
    trench: s('Rising Tide', 'A slow tide that swallows shots', c(1, .9, { v: 210, r: 26, grow: 24, look: 'orb', tone: 'green', drag: 120, again: .35, life: 2 }), { clear: true }),
    admiral: s('Full Broadside', 'Three rows of heavy shells', c(3, .3, { rows: 34, r: 15, tone: 'orange' }), c(6, .16, { rows: 24, beat: .06, v: 460, r: 11, look: 'orb', tone: 'rose' })),
    goliath: s('Dreadnought Salvo', 'Ten missiles behind a shell', c(1, .6, { v: 460, r: 22, look: 'orb', tone: 'orange', pop: c(8, .1, { ring: true, tone: 'orange' }) }), c(10, .09, { fan: 1.6, beat: .04, v: 280, home: 5, r: 8, tone: 'orange' })),
    umbra: s('Heir of the Deep', 'Its spines light up while it charges; the breath crosses the screen', { beam: 1.3, w: 27, dmg: 1.9, tone: 'violet', breath: true }),
    titan: s('Rift Breath', 'Three rifts that tear on their way', c(3, .24, { fan: .45, v: 250, r: 24, look: 'orb', tone: 'violet', drag: 90, again: .3, life: 2 })),
    sentinel: s('Lost Second', 'A wave now, and the same one later', c(2, .5, { beat: .7, v: 620, r: 28, look: 'crescent' }), { mend: 8 }),
    heart: s('Palpitation', 'Two beats that hit everything near', c(10, .16, { ring: true, v: 420, r: 13, look: 'orb', tone: 'rose' }), c(3, .28, { beat: .25, v: 480, r: 24, look: 'crescent', tone: 'rose' }), { heal: .05 }),
    amaranth: s('Loose Leaves', 'Pages that spin away and come back', c(5, .2, { fan: .9, v: 430, r: 13, look: 'blade', tone: 'rose', back: 400, again: .7 })),
    joric: s('Two Lances', 'Two lances that go through everything', c(2, .55, { rows: 44, v: 940, r: 15, tone: 'gold' })),
    kurogane: s('Red Cog', 'A toothed wheel that saws as it goes', c(1, .3, { v: 200, r: 30, look: 'blade', tone: 'rose', again: .16 })),
    solari: s('Sunburst', 'A crown of light, and one ray from its middle', c(10, .16, { ring: true, v: 500, tone: 'gold' }), { beam: .5, w: 14, dmg: .7, tone: 'gold' }),
    valerius: s('Fair Price', 'Seven pearls that each find a buyer', c(7, .2, { fan: 1.4, v: 360, home: 7, r: 9, look: 'orb' })),
    volkov: s('Fangs', 'Two jaws that close on what is ahead', c(2, .6, { rows: 60, v: 700, r: 24, look: 'crescent', tone: 'rose' })),
    kaelen: s('Right of Way', 'A calm wave: no shot gets past it', c(1, .7, { v: 420, r: 38, look: 'crescent' }), { clear: true, mend: 5 }),
    ailuran: s('Night Claws', 'Four quick scratches in the dark', c(4, .3, { rows: 15, beat: .05, v: 1050, r: 11, look: 'blade', tone: 'green' })),
    bloomstrider: s('Petal Fall', 'Petals that drift from above, and a little repair', c(9, .24, { from: 'roof', beat: .07, v: 520, r: 14, look: 'blade', tone: 'green' }), { heal: .05 }),
    celestiari: s('Wingbeat', 'Two fans of feathers', c(6, .18, { fan: 1.1, v: 620, r: 9, tone: 'gold' }), c(6, .14, { fan: 1.9, beat: .04, v: 420, r: 9 })),
    ethereal: s('Phase Bolt', 'A bolt, and its echo a moment later', c(3, .5, { beat: .3, v: 860, r: 15, tone: 'violet' }), { safe: .8 }),
    human: s('Old Reliable', 'Everything in the racks, straight ahead', c(6, .14, { rows: 14, v: 700, r: 8, tone: 'gold' }), c(4, .2, { fan: 1, beat: .06, v: 380, home: 5, r: 9, tone: 'orange' })),
    kryllian: s('Pincer Move', 'One claw from the roof and one from the floor', c(3, .32, { from: 'roof', beat: .1, v: 620, r: 20, look: 'crescent', tone: 'orange' }), c(3, .32, { from: 'floor', beat: .1, v: 620, r: 20, look: 'crescent', tone: 'orange' })),
    kryx: s('Three Marks', 'Three claws that do not lose the scent', c(3, .42, { fan: .5, v: 480, home: 6, r: 16, look: 'crescent', tone: 'orange' })),
    riftspinner: s('Loose Thread', 'A long thread of light that sways', { beam: 1, w: 8, dmg: 1.2, sweep: .3, tone: 'violet' }, c(4, .14, { fan: .8, v: 300, drag: 60, tone: 'violet' })),
    synthetic: s('Parallel Lines', 'Two rays that never meet', { beam: .8, w: 7, dmg: .7, rows: 30, n: 2, tone: 'cyan' }, c(1, .4, { v: 760, r: 18, look: 'orb' })),
    freefleet: s('Shooting Star', 'One star and the sparks of its tail', c(1, .8, { v: 1000, r: 20, tone: 'gold' }), c(7, .1, { beat: .04, v: 760, r: 8, scatter: true, tone: 'gold' })),
    explorers: s('Compass Rose', 'Four points that go out and find the way back', c(8, .24, { ring: true, v: 460, r: 13, look: 'orb', tone: 'gold', back: 300, again: .8 })),
    solara: s('Daybreak', 'A low sun that rises over everything', c(1, .8, { v: 300, r: 22, grow: 40, look: 'orb', tone: 'gold', again: .5, life: 1.6 })),
    commerce: s('Special Delivery', 'Three crates of something that explodes', c(3, .3, { fan: .6, v: 360, slow: .5, r: 17, look: 'orb', tone: 'gold', life: .9, pop: c(7, .12, { ring: true, v: 300, tone: 'orange' }) })),
    goshawk: s('Both Barrels', 'Two shells side by side, and what they carry', c(2, .42, { rows: 26, v: 620, r: 15, tone: 'orange', pop: c(5, .1, { fan: 1.2, v: 420, r: 7, tone: 'gold' }) })),
    swift: s('Crossed Blades', 'Two crescents that cross, go out and come back', c(2, .4, { rows: 60, sway: 90, v: 560, r: 20, look: 'crescent', back: 380, again: .8 })),
    aeon: s('Held Breath', 'Erases every shot, and answers with one great orb', c(1, 1, { v: 240, r: 28, look: 'orb', tone: 'violet', again: .5 }), { clear: true }),
    bubble: s('Bubble Stream', 'Bubbles that float, bounce and burst', c(8, .16, { fan: 1.6, v: 230, slow: .5, r: 15, look: 'orb', bounce: true, life: 2, pop: c(3, .08, { ring: true, r: 6 }) })),
  };

  // What is picked up in the Slipstream. Each thing goes from level 1 to 15 by taking the same one again. Each pair of numbers: what it is worth at level 1 and at the last one.
  const ARM_TOP = 15;
  // One gun at a time: another one starts at level 1, and the one before is lost. `every`: seconds between shots. `size`: how large each one is drawn. All of them start slow, weak and narrow, and grow with each badge.
  const GUNS = {
    // More shots, a wider arc and harder shots.
    spread: { name: 'Spread Shot', tag: 'Spread', icon: 'cluster', tone: 'orange', every: [.38, .14], dmg: [5, 11], n: [2, 9], arc: [.1, 1.6], size: [.4, .8], v: 600 },
    // Everything to the front: harder and faster.
    focus: { name: 'Focused Shot', tag: 'Focused', icon: 'cannon', tone: 'cyan', every: [.34, .075], dmg: [9, 32], n: [1, 3], size: [.5, 1.25], v: 680 },
    // Goes through the whole screen and hits all that is on its line at once. At the last level it does not go out while the ship fires.
    laser: { name: 'Laser', tag: 'Laser', icon: 'laser', tone: 'violet', every: [1.15, .3], dmg: [18, 62], w: [2.5, 16], beat: .08, steady: 25 },
  };
  // They leave with the gun, at their own pace. One kind at a time, as with the guns. `n`: how many leave.
  const MISSILES = {
    // They fall to the ground and follow it. The first goes to the floor, the second to the ceiling, and so on by turns.
    ground: { name: 'Surface Missiles', tag: 'Surface', icon: 'torpedo', tone: 'gold', every: [1.3, .8], dmg: [26, 46], n: [1, 6], v: 270, r: [34, 46] },
    homing: { name: 'Homing Missiles', tag: 'Homing', icon: 'missile', tone: 'rose', every: [1.2, .65], dmg: [18, 32], n: [1, 5], v: [300, 560] },
    // One every so often, and a great blast that also puts out the shots.
    atomic: { name: 'Atomic Missile', tag: 'Atomic', icon: 'gravbomb', tone: 'green', every: [8, 4.5], dmg: [280, 1300], n: [1, 1], v: 230, r: [110, 200], far: 300 },
  };
  const HELP = { speed: { name: 'Speed', tag: 'Speed', icon: 'speed', tone: 'gold', top: 5 }, shield: { name: 'Shield restored', icon: 'shield', tone: 'cyan' }, life: { name: 'Hull repaired', icon: 'repair', tone: 'green', part: .35 },
    // Only in the Classic mode. An option goes behind the ship and fires with it; a barrier is one more hit for the shield; a capacitor fills the charged shot sooner.
    option: { name: 'Option', tag: 'Option', icon: 'suns', tone: 'orange', top: 4 }, barrier: { name: 'Barrier', tag: 'Barrier', icon: 'field', tone: 'violet', top: 3 }, coil: { name: 'Capacitor', tag: 'Capacitor', icon: 'perk-hope', tone: 'cyan', top: 4 } };
  const LANE_ARMS = { ...GUNS, ...MISSILES, ...HELP };
  // What the capsules carry, by turns. One of guns or of missiles changes of kind every `turn` seconds, and does not change while the ship is near: whoever waits, chooses.
  const BAG = ['gun', 'missile', 'gun', 'shield', 'missile', 'gun', 'speed', 'gun', 'missile', 'life', 'gun', 'missile'], CAPSULE = { gun: Object.keys(GUNS), missile: Object.keys(MISSILES), turn: 4.5 };
  // How a badge goes about the screen: its speed, its turn, how far from the edges it turns back, and the seconds until it leaves by the left.
  const ROAM = { v: [38, 30], spin: .7, edge: 26, stay: 26};
  // A lost ship takes this part of the levels of each thing with it.
  const LOSS = .34;

  // What is solid in each module of the side-scrolling stages: 40 × 42 bits, row by row. Written by scripts/modules.py.
  const MASKS = {
    '01': {
      top: [
        '///////////////////////////////////////////////////h/////4D/////gH////+AP////4A5f//BABg///AAECf//AAQIf4+AAAgAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////////////////z/////+H////54R/5//niBfj/+fwA+H/w4AD4P/AAAPg/4AAA+DfAAADwN8AAAHAnwAAAACfAAAAAB8AAAAAHwAAAAAPAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '////////////////////////////////////////////////4//////B/////4H////+AZ////YDn5/9ZgMPD/g0BgcHeDwaBgZ4L/AABngnhAACODjwAAIwEAAAABAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '///////////////////////////////////////////////x//////D/////8D0////gOB//5+A4H//BYBAP/4AgEAf/ACAAB/4AIAADwAAgAAOAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '/////////////////////////////////////+H/////gH////+AP////4A/////DB/n///8F+H///wBY///+AAh///wACCf/+AAIB//8AAgP//4AAAP/+AAAA8/wAAA/xdAAAD/FgAAAP8GAAAAPwQAAAA/AAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '/////////////////////////////////////////////H////94T/5//36H//////f/////5/7////Bfn///4A8P///ACA///8AID///gAgH//8AAAf//wAAA//+AAAB//wAAAD/+AAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '///////////////////////////////////j/////73/////P/////Yf////9gf////8Dh///+/gH//9aIgf//gzgB//0CKAB/6QIYAH/gAhgAf+AAPAB/4AA8Av/gABgB/+AAGQ//4AA5//+AAH///4AAf//jAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////H/////8H/////wP///7+H////H4D///wfgP//+B+AP//gBYAP/4AAgAf/AACAA/4AAIAH/8AAn///4AAP///AAB///4AAAAD8AAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '////////////////////////////////////////////////////////////////8P/////gf////4A9f///wDg///+AGD///8D4J///+/gj////8AP////AH////gAf///+AB////gAD///8AAH///AAAf//gAAAv/9gAAA//+AAAB//4AAAH+YAAAAfwAAAAB/AAAAAHwAAAAAeAAAAAB8AAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '/////////////////////////////////////////////////////////////////H/////4T/////iBf////QA////4AD////gAP///+AA/////wD/////wH////jgf///gAAx//YAAAP/4AAAAD/gAAAAP8AAAAA3wAAAADfAAAAAN8AAAAAnwAAAAAfAAAAAB8AAAAAHwAAAAAfAAAAAB8AAAAADgAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '/////////////////////////////////////////////////////////////+f/////h/////8f///9Zn////g2////+DbR///4PIGf/3gsg5//eCYHH/84GY8H/jAA+gf+EACCB/4QAEQH/xAAPAf/AAAAD/4AAAA//gAAAP/8AADF//QAAP//8AAAf//gAAAf/4AAAAI+AAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '///////////////////////////////////////////////x//////D/////8H/////wO////+A5///hYBP//8AgEf//gD8T//+AP9///4Av////wAP////AAH////gAf///+AAf///4AA////AAA///4AAAP//gAAGf/0AAAf//AAAB//4AAAAZ/gAAAAD+AAAAAP4AAAAAPgAAAAAeAAAAAD4AAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      ],
      bottom: [
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAA/4AAAAH/gAAADf5gAAAf/sAAAD//hMAAP/+H/4B//8//wP////////////////////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAD8NAAAB//8AAAf/+AAAD//wDAf///geH////7////////////////////////////////////////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAwAAAAH+AAAA//wAAA///AAB///4AA///+gAP///qAB///6AAP//5AAB///EAAH//8QADf/8QAAf//wAAB//+AAAP//0AAB///AAAH///AAIf//+BhB////OIH/////g//////3///////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAB3AAAAD/wADAD/8AAeA//gH7+H//B///////////////////////////////////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAADf/AAAH//8AAA//7gAAH/gEAAAf+A4AAB/gDgAAH+AEADBf4AwAeH/wBgB5//gAAP//+AAB////gAH////AAf////4D/////4f////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAA/wAAAAD/B/AAB///8AAP///wAA////AAB//AAAAA/4AAAAH/wAAAB//wAAAf//wAAH///gDAf///AeD////x4f///8PgD///B+D/////+///////////////////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAACAAAAAAADwAAAAgP8AAAiA/wAACID/gAAIwP/AAArA/8AAC9n/wAAP+PgAAB/9+AAAf//8AAD///4AAH///AAAf//+QAA///5AAH////wA////+AH////wA/////AD////+DH////ge///2gB///8QAP///RAB///xAAH//+AAAf//wAAB///gAAH///gYQf////iD/////4f////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAA/4AAAAP/4AAAB//wAAAP//gAAB//+AAAH//4AAA///wAAD///ADA///+AeH///8B4f///wPj////h+A//njv+H//B///////////////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAHwAAAAAeAAAAAB8AAAAAH8AAAAAfwAAAAB/mAAAAH//gAAA//+AAAL/+YAAB//8AAAH///AAA////AAH///+AAf///+AB////4AB////8AP////8B////v4H///+Pjf///4Af////gD/////AP////+D///////////////////////////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+4AAAAA/4AAAD7/4AADH//4AAP///wAA////44H/////gf////4B////8AD////wDP////+f/////7////////////////////////////////////////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAH/gAAAC//gAAB///AAAf//+AAD///8AAN////AAP///4AB////AAH///8AA////gAH///+AA//l/oAH/8X+AAf/x/4AD/+D/wAf/4f/AB//x/4AH/9//gDf///8Af////AB////0AP////gB////+GH////4wf////yB/////4H/////w//////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAPgAAAAAeAAAAAD4AAAAA/gAAAAD+AAAAGf4AAAH//gAAAf//AAABn/9AAAA//+AAA///4AAP///wAB////gAf///+AB////4A////8AP////wB/f//+AHw///+DAH///4fB////7+P//////////////////////////////////////////////////////////////////////////////',
      ],
    },
    '08': {
      top: [
        '//////////////////////////////////////////////98f//+AH9///4AAD///AAAH//4AAAf//gAAB//+AAAB//wAAAH//AAAAf/8AAAB//wAAAH/+AAAAP/wAAAA//AAAAD/8AAAAD/gAAAAP+AAAAA/wAAAAB+AAAAAH4AAAAAPAAAAAA8AAAAABwAAAAAGAAAAAAYAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////8AAH/gAAAAH+AAAAAPwAAAAAfAAAAAA8AAAAADwAAAAAHAAAAAAcAAAAABwAAAAADAAAAAAMAAAAABgAAAAAGAAAAAAIAAAAAAgAAAAACAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////8AB////AAf///4AD///+AAP///wAA///8AAD//+AAAP//gAAA/wbAAAD/AkAAAP8hQAAAfgFgAAAoAWAAACgBYAAAJAFgAAA0AsAAADIEwAAAGfmAAAAMAwAAAAeOAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////9////gAH////gAf///8AB+Z//gAH4B/4AAfgH/gAAAAP8AAAAAfwAAAAA8AAAAADwAAAAAGAAAAAAYAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////8AB//4AAAP/4AAAA/7AAAAD+sAAAAP5wAAAA/3AAAAH/8AAAAf/4AAAB//8AAAADwAAAAAPAAAAAA8AAAAADQAAAAANAAAAAAUAAAAABAAAAAAEAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////8AP//4AAA//+AAAB//QAAAH/5AAAAf8gAAAB/yAAAAH+AAAAAfIAAAAA4gAAAADAAAAAAMAAAAAAgAAAAACAAAAAAIAAAAAAgAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////8////gAD///8AAf///AAA///wAAH//+AAAf/4IAgA/wAgAAH/ACAAAf8AIAAAAQAgAAABACAAAAEAIAgAAQAgDAAAACAAAAEAIAAACQBgDAALoCBeAB/wIH+AD+Agf4AHwGI+AAOE8hwAAQT6CAAAD/8AAAAH/wAAAAf+AAAAAfwAAAAA+AAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////8AB//gAAAHmeAAAA48cAAADH8wAAAc/5gAABmBmAAAGQDMAAASAEwAABIATAAAEgAIAAASAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////8AOf/cAAA///wAAD///AAAH//4AAAP//gAAA//8AAAB//wAAAD/+AAAAH/wAAAAdvAAAAB2cAAAAHJwAAAAMmAAAAAyYAAAABBAAAAAEEAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////8AP+D4AAA/wHgAAD/AeAAAH8B4AAAPgHgAAA+AeAAAD4B4AAAPgHgAAA+AeAAAD4AwAAAPgCAAAA+AAAAAD4AAAAAfgAAAAA+AAAAABgAAAAAGAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////8A////AABf/+IAAB//gAAAH/IAAAAfwAAAAD8AAAAAPgAAAAA8AAIAAHwAAAAAfAcAAAB4D4AAADgPgAAAOAcAAAA8AAAAADwAAAAAHgAAAAAeAAAAAA8AAAAAD8AAAAAH8BAAAAH/4AAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
        '//////////////////////////////////////////////8AfP//4AAd5/4AAA/D+AAAD8PwAAAPyfAAAA+Z8AAADxjwAAAPPPAAAA888AAADz54AAAPfngAAA8+8AAABzzgAAAHPOAAAAOcwAAAA5nAAAABmYAAAADLgAAAAMMAAAAAQwAAAABmAAAAACYAAAAAPAAAAAAcAAAAABgAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
      ],
      bottom: [
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAADwAAAAAPAAAAAB+AAAAAH4AAAAAfgAAAAD/AAAAAP8AAAAB/4AAAAH/gAAAA//AAAAD/8AAAAP/wAAAB//gAAAP//AAAA//8AAAD//wAAAP//AAAB//+AAAH//4AAA///wAAD///AAAf//+AAD///8AAP///wAA////gAH///+AAf///4AD////wP//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAAf+AAABD/8IAAEf/4gAA7//2AAC///8AAP///wAA////AAB///8AAH///gAAP//+AAA///wAAF//+gAAX//6AADf//sAAM//8wAAx//jAAHD/8MAAcH/g4AB4P8HgADx/48AAP//7wAA////AP//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACEAAAAAQIAAAACIQAAAAZ5gAAADnnAAAAOecGAAA79w8AADnnH4ABPe//gAF///+AAf///8AD////wAf///+AB////4AD////AAP///+P//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAEAAAAAAQAAAAgDAAAAHAIAAAAeBgAAAP4eAAAH/nwAAP//+AAD///4ABf//5gAP//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAwAAAAAHAAAAAA4AAAAADgAAAAAeAAAAAD4AAAAAPAAAAAB8AAAAAPwAAAAA/AAAAAH8AAAAA/wAAAAD/AkAAAf/DwAAD/9vAAAf/98AAD///gAAf//+AAD///4AAZ///wADf///P//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAgAAAAAAAAAAAB/wAAAAfggAAADwB+AAA+IH4AAHghnAAA8SYYAADj7BgAAeO4CAARw+AJABPH+AmAM///iYAz5/35wDO//PnAc5/9ucBzkf/xwHvw/mHAOeB4YcA44PDDwDz/oYOAHPwjB4AeBCwPAA+A4B8AD8AgfgAH8DD+AA/4/f4AD/j5/wP//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAPAAAAAB+AAAAAP8AAAAA/wAAAAD/AAAAAP8AAAAO/3AAAB//+AAAH//4AAAf//gAAB//+AAAf//+AAD///8AAf///4AB////gAH///+AAf///4AD////wAf////gB////+AH////4Af////gL////+B/////8P//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAQAAAAABgAAAAAGAAAAAAYAAAAABgAAABg/gQAAGA8BgAAd//OAADx/48AACH/hAAAcf+GAP//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAABgAAAAAMAAAAABwAAAAAHAAAAAA8AAAAAbwAAAADPAAAAAd8AAAAB3wAAAAPfAAAAE98AAAA33wAAADffAAAAd+8AAAD37wAABv/nAAAM6+cAAB3r54AAXfvngACde++AAb57/4ABrnv/gP//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////AA////8AB////gAD///+AAP///wAA8P8PAADgPAcAAMA8AwABwBgDgADAGAOAAMAYAwAAwBgBAADAGAEAAMAYAQAAwBgBAP//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAIAAAAAAwAAAAABgAAAAAHAAAAACOAAAAAGeAAAAAO8AAAAA/8AfAAD/8CAAAH/8REAAP//PAABP//8AAD///4AAH///wAAB//+AAA///4AAAb//gAAAf/+AAAAf/8AAAA//4AAAD//gAAAP/+AAAD/f4AAAP9/gP//////////////////////////////////////////////',
        'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoAAAAACwAAAAALAAAAAAsAAAAACwAAAAALAAAAAAsAAAAAGwAAAABboAAAABuAAAAAG4AAAAAbgAAAABuAAAAAO8AAAAA7wAAAAHvgBgAA++AfAAH78H8AAfv//wAB+///P//////////////////////////////////////////////',
      ],
    },
  };

  // How each boss fights. What it can do is in rules/acts.js; what protects it, in rules/weakness.js.
  //   `acts`: its attacks and defences in each phase. Between two of them it fires as always. It never repeats one twice in a row.
  //   `wave`: who answers when it calls, how they come, how many and every how many seconds. While it lives nobody else comes.
  //   `sleeps`: it comes in switched off, as far as the middle of its hall, and lights up there. `form`: phase in which it changes its body for its second form.
  const BOSSES = {
    goliath: { last: 'carpet', acts: [['carpet', 'hangar'], ['overload', 'hangar', 'ram'], ['overload', 'ram', 'carpet', 'hangar']], wave: { who: ['escort'], how: 'stream', n: 4, every: 16.9 }, form: 2, name: 'Goliath Unchained' },
    colossus: { acts: [['ram', 'magnet'], ['ram', 'magnet'], ['ram', 'magnet', 'coil']], wave: { who: ['disk', 'barrier'], how: 'wall', n: 3, every: 18.2 } },
    kraken: { acts: [['wheel', 'dive'], ['wheel', 'dive'], ['wheel', 'dive', 'squeeze']], wave: { who: ['finned', 'swarmer'], how: 'ring', n: 6, every: 15.6 } },
    titan: { acts: [['charge', 'brood'], ['breath', 'whips'], ['breath', 'whips', 'charge']], wave: { who: ['parasite', 'mosquito'], how: 'stream', n: 5, every: 16.9 }, form: 2, name: 'Rift Titan Unbound' },
    quartz: { acts: [['blink', 'prism'], ['blink', 'prism', 'coil'], ['blink', 'prism', 'coil', 'squeeze']], wave: { who: ['shardling', 'hunter'], how: 'ring', n: 5, every: 16.9 } },
    sentinel: { acts: [['hands', 'stop'], ['hands', 'stop'], ['hands', 'stop', 'squeeze']], wave: { who: ['hunter', 'lancet'], how: 'pincer', n: 3, every: 16.9 }, sleeps: true },
    engine: { acts: [['volley', 'squeeze'], ['cross', 'flare'], ['cross', 'flare', 'squeeze']], wave: { who: ['escort', 'saw'], how: 'wall', n: 4, every: 16.9 }, sleeps: true, form: 2, name: 'Celestial Engine: Supernova' },
    heart: { acts: [['walls', 'squeeze'], ['walls', 'squeeze', 'coil'], ['walls', 'squeeze', 'coil']], wave: { who: ['parasite', 'brood'], how: 'ring', n: 6, every: 15.6 } },
  };
  // Hard but fair: the speed of the ship from which the bosses go at their full pace, on the map and in the Slipstream (a middling ship, as it comes: 108 and 116), and the least pace they are held back to. See rules/tempo.js.
  const FAIR = { map: 100, lane: 110, least: .6 };
  // How they arrive (rules/entrance.js). `time`: seconds, at least; `v`: units a second, for the ones that come from farther. `wide`, `rig`: half of their length, for the ones of one piece and for the modular ones. `out`: how far out of the screen they start. `ahead`: how far in front of the ship they stop. `before`: how far before the middle of the hall, at most. `wall`: how far from its last wall, at least. `chain`: how far Systole reaches from the wall. `least`: the shortest way in.
  // `nose`: how much of that half goes in front, for whoever is in the way; `push`: how fast it is taken out of it. `lane`: seconds, at most, in a side-scrolling stage.
  const ARRIVE = { time: 2.4, v: 240, wide: 220, rig: 260, out: 30, ahead: 345, before: 160, wall: 240, chain: 200, least: 260, nose: 1.1, push: 460, lane: 7 };
  const FIGHT = {
    wake: 2.2, morph: 2.8, // seconds
    rest: [7.3, 6.2, 5.2], most: 12, // seconds between two acts in each phase; called enemies alive at the same time
    // What its great blows take of the hull, through the shields; and the part of its life that brings its next attack before its time.
    maul: { ray: .3, rush: .35}, toll: .16,
    weary: 1.8, armoured: .7, // what reaches a boss that is out of breath, and one in its second form that is not
    // The breath: debris falls and makes shelters; the ship breaks in, and whoever is outside when it comes loses this part of the hull.
    breath: { fall: 1.5, load: 5.6, burn: 1.5, share: .55, tired: 4.2, spots: 2 },
  };
  // How a boss dies (rules/wreck.js). `life`: seconds that its body lasts, blowing up; `every`: seconds between two explosions, at first and at the end; `size`: how large they are, the same way. `loose`: until its last piece comes loose; `g`, `v`: how it falls, and its greatest speed; `turn`: radians a second; `apart`: how fast the pieces part; `lean`: how far one that falls whole leans over.
  const WRECK = { life: 10, every: [.75, .09], size: [11, 38], loose: 1.8, g: 60, v: 80, turn: [.2, .6], apart: .1, lean: .3 };
  // The dome that shuts a boss in (rules/ward.js). `size`: width and height of its hull. `near`: how much of its length is behind the dome. `gap`: units to spare.
  // `half`: from the middle of the dome to its end, in radians. `turn`: radians a second.
  const DOME = { near: 1, gap: 24, half: 1.13, turn: 2.6, size: { kryx: [380, 196], goliath: [400, 200], colossus: [385, 197], kraken: [430, 262], titan: [440, 175], quartz: [400, 267], sentinel: [440, 173], engine: [430, 266], heart: [360, 291], mandible: [420, 202] } };
  // The Precursor Mantis (rules/mantis.js), designed by the author. Seconds, units and radians a second.
  //   `back`: it leaves the walls. `track`: it stays still and turns to the ship (`turn`). `charge`: its claws open. `close`: its two beams go from half a turn apart to parallel (it still follows, at `follow`). `sweep`: with them parallel it turns, `drift` units a second where the ship is, never more than `most`. `fade`: they go out.
  //   `aim`: it picks its line, and for the last `lock` it no longer corrects it. `dash`: units a second. `stun`: against the wall, bare.
  //   `gap`: between the two beams, one ship and a half. `half`: half the width of a beam. `reach`: from its middle to the points of its claws. `rocks`: debris that falls when it hits a wall.
  //   `gun`: what each of its four turrets fires, and how often. `seat`: from the wall to the middle of a turret.
  const MANTIS = { back: 1.8, track: 1.5, turn: 1.7, charge: .9, close: 3, follow: .9, sweep: 5, drift: 40, most: .26, fade: .35, aim: 1.6, lock: .9, dash: 600, stun: 4.5, gap: 117, half: 7, reach: 186, rocks: 8, gun: { n: 3, fan: .24, v: 104, wait: 2.8 }, again: 10, seat: 13 };

  // The bosses in pieces, one for each region: the author's kit. How they move and what has to be done to each is in rules/rigs.js; their pieces, in rig-frames.js.
  //   `maul`: part of the hull that its punishment takes. It goes through the shields. `far`: how far it stays from the ship. `v`: speed. `loose`: how far over or under it the ship can go before it follows. `level`: its height in the arena, when it does not follow.
  //   `share`: part of its life that each opening, piece or round can take, so that its rule has to be played again and again, however hard the ship hits.
  //   The Trench: its `brood`, how many jellyfish in each phase and the seconds between two; `feast`, seconds that its mouth stays open to swallow the dead ones, and what each one mends (`heal`).
  //   `wave`: who answers when it calls, as in bosses.js.
  const MODULAR = {
    bastion: { loose: 110, name: 'Bastion IX', maul: .3, far: 330, v: 60, share: .17, cycle: 7.6, open: [1.5, 5.6], more: 2, dip: 1.1, grace: 1.9, brace: .9, outside: .05, lift: [.3, 13], slam: .1, bounce: [.24, 2], travel: 66, laser: { warn: 1.4, on: 6, turn: 30, long: 1100 }, wave: { who: ['scout', 'wasp'], how: 'pincer', n: 2, every: 17 } },
    quebranta: { name: 'Quebranta', maul: .3, far: 0, v: 0, share: [.34, .17, .08], speed: [62, 118, 178], mend: 12, wave: { who: ['dart', 'disk'], how: 'stream', n: 3, every: 18 } },
    sistole: { loose: 30, name: 'Systole', maul: .45, far: 330, home: 255, reach: 480, v: 95, share: .2, prowl: 3.4, ray: { fall: 1.5, load: 4.6, burn: 2.8, share: .55, half: 66, spots: 2 }, wave: { who: ['parasite', 'swarmer'], how: 'ring', n: 5, every: 16 } },
    vespera: { loose: 190, name: 'Vespera', maul: .3, far: 300, v: 80, share: .13, round: 3.8, wave: { who: ['brood', 'hunter'], how: 'ring', n: 4, every: 17 } },
    boreal: { level: .56, name: 'Boreal', maul: .45, far: 330, v: 70, share: 1 / 6, hook: .02, wave: { who: ['finned', 'swarmer'], how: 'stream', n: 4, every: 17 } },
    caldera: { name: 'Caldera', maul: .4, far: 0, v: 118, share: 1 / 6, every: 6.5, wave: { who: ['wasp', 'mechabug'], how: 'pincer', n: 3, every: 17 } },
    dionea: { loose: 160, name: 'Dionaea', maul: .35, far: 360, v: 45, share: .26, head: .05, sleep: 8, open: 5, wave: { who: ['beetle', 'mosquito'], how: 'ring', n: 3, every: 18 } },
    meridiano: { loose: 130, name: 'Meridian', maul: .45, far: 350, v: 45, share: .34, seal: .05, open: 5.5, cycle: 5.6, wave: { who: ['brood', 'disk'], how: 'wall', n: 3, every: 18 } },
    vespa: { loose: 120, name: 'The Wasp Queen', maul: .4, far: 330, v: 90, share: 1 / 14, bee: .022, every: 1.25, wave: null },
    fosa: { loose: 90, name: 'The Trench', maul: .5, far: 350, v: 60, share: .17, cycle: 5.4, pull: 76, brood: { n: [0, 6, 8], every: .75, first: 1.4 }, feast: 4.6, heal: .012, wave: { who: ['finned', 'krill'], how: 'ring', n: 4, every: 18 } },
    almirante: { loose: 140, name: 'The Red Admiral', maul: .35, far: 345, v: 45, share: .15, link: .02, open: 6, yard: { arms: [2, 3, 4], next: 4, link: 2.3, most: 6, size: 84, v: 92, rest: 4 }, wave: { who: ['blade', 'wasp'], how: 'stream', n: 4, every: 17 } },
  };

  // What is common to every inside of a boss (rules/den.js): its size in units, how long the dark lasts, and the way out.
  const DEN = { size: [960, 941 * 960 / 1672], dark: .75, out: 1.5 };
  // The inside of The Trench. Its line, the glands of its ceiling, where the organ hangs from and the way out are the author's (art/fosa/fosa.json), in pixels of the picture.
  //   `k`: units for each pixel: at the usual distance the picture is never enlarged. `hold`: seconds that the acid takes from the first to the second `level`; less in each phase.
  //   `life`: seconds of hits that the organ holds: at least the first, however hard the ship hits, and at most the second (`last`, in the last phase). `share`: part of the life of the boss that goes with it.
  //   `gulp`: what being swallowed takes of the hull. `burn`: what each touch of the acid takes, every `sear` seconds. `choke`: seconds that the boss coughs, with its light in the open.
  const BELLY = {
    size: [1672, 941], k: 960 / 1672, hold: [27, 27, 23], level: [800, 300], life: [7, 13], last: [11, 17], share: .16, gulp: .1, burn: .09, sear: .5, choke: 6, again: 9,
    // The organ, besides: it fires at the ship (`gun`: seconds between shots in each phase, how many, how open and how fast). In the first two phases, each time its life goes down to one of `cuts` it hides in the ceiling, the acid stops and it answers with `rounds` curtains of rays; in the last one it does not hide, and they come one after another.
    // `ray`: seconds that a curtain is announced and that it burns, the rest between two, how far apart its rays are and half of their width. `angles`: upright, level and both ways across, by turns.
    gun: { every: [1.7, 1.4, 2.2], n: 3, fan: .24, v: 105 }, cuts: [.66, .33], rounds: [3, 4], ray: { warn: 1.15, burn: .6, rest: [.35, .35, 1], gap: 84, half: 13, angles: [0, 90, 45, 90, 0, 135] },
    roof: [[78, 560], [118, 486], [128, 412], [158, 384], [224, 341], [275, 326], [350, 332], [438, 364], [490, 367], [550, 346], [592, 316], [643, 270], [685, 242], [715, 215], [778, 188], [828, 182], [900, 207], [943, 205], [995, 182], [1068, 126], [1116, 98], [1200, 84], [1290, 51], [1350, 45], [1410, 58], [1470, 85], [1522, 130], [1555, 187], [1579, 254], [1582, 312]],
    floor: [[78, 585], [91, 642], [126, 693], [200, 745], [300, 801], [406, 852], [501, 875], [622, 881], [679, 874], [805, 829], [884, 794], [968, 747], [1061, 695], [1130, 646], [1220, 605], [1282, 577], [1380, 540], [1454, 506], [1513, 470], [1562, 418], [1579, 364], [1582, 312]],
    // The glands: how far from the left, and how wide each one is.
    glands: [[314, 112], [507, 133], [672, 98], [887, 118], [1082, 109], [1408, 96], [1510, 87]], exit: [104, 486],
    // The organ hangs from one of these places of the ceiling, another one each time that it comes out. Hurt, it deflates down to `least` of its size, but it is as easy to hit as before.
    anchors: [[770, 193], [915, 208], [1055, 140], [1163, 96], [1300, 54]], organ: { len: 296, sway: 61, least: .6 }, jerk: .11,
    drop: { every: [.78, .5], swell: .85, v: 30, g: 400, dmg: 15 },
  };
  // The hangar of the Iron Goliath: modules of the author's shipyard (art/stages/01), his doors (Bastion IX) and his orange reactor (art/stages/02), put together by scripts/hangar.py.
  //   `mouth`: where it is on its hull, forwards and down, and `near`, how near the ship has to be to go in. `open`: seconds that it stays open. `hold`: seconds until the reactor is vented, and `warn`, the last ones, with the doors shutting.
  //   `who`: its fighters, `rows`: their heights. `every`, `v`: seconds between ranks, and their speed. `tired`: seconds that it is left with its reactor broken.
  const HANGAR = {
    art: '01', tops: [3, 1, 7, 3, 1], floors: [1, 9, 1, 3, 1], mouth: [27, 15], near: 34, open: 6.5, hold: [15, 14, 13], warn: 3, life: [5, 9], share: .15, tired: 3.4,
    reactor: [806, 270], exit: [10, 270], who: 'strike', rows: [160, 270, 380], every: 1.9, v: 165, dmg: 15,
  };

  // The way of a run. After each boss two portals open and the player takes one of them.
  const OPTIONS = 2;
  // The first regions of a run: whoever crosses this many may leave for the Prosperity, or go deeper for as long as they last.
  const WAY = 4;
  // What a step asks for: enemies alive around the ship on arrival and after LENGTH seconds, and the life of its boss.
  const CROWDS = [[5, 33], [16, 90], [34, 145], [54, 230]], LENGTH = 320, BOSS_HP = [1700, 20000, 74000, 300000];
  const crowdAt = d => d < WAY ? CROWDS[d] : [54 + (d - 3) * 6, Math.min(290, 230 + (d - 3) * 6)];
  const bossAt = d => d < WAY ? BOSS_HP[d] : BOSS_HP[3] * (1 + (d - 3) * .4);
  // How hard shots, lasers and the like hit: one more for each step at first, a third of that afterwards.
  const gradeAt = d => d < WAY ? d : 3 + (d - 3) * .3;
  // The Slipstream (lane.js) opens as a third portal after the first region, and again every so many. It is an extra: it takes no step of the run.
  const DRIFT = { first: 1, every: 3 };
  // Secret ways: whoever takes these regions one after another finds that one of the two portals leads somewhere else.
  // `path`: the last regions of the run. `to`: the secret room. After it, the two portals that were due open again.
  const SECRETS = [
    { path: ['graveyard', 'hollow'], to: 'vault' },
    { path: ['belt', 'hollow', 'forge'], to: 'hour' },
    { path: ['graveyard', 'eater', 'storm'], to: 'cradle' },
    { path: ['storm', 'graveyard'], to: 'hour' },
    { path: ['forge', 'eater'], to: 'cradle' },
    { path: ['garden', 'hive'], to: 'cradle' },
    { path: ['hollow', 'reef'], to: 'vault' },
    { path: ['hive', 'reef'], to: 'hour' },
    { path: ['temple', 'datavault'], to: 'vault' },
    { path: ['garden', 'temple'], to: 'hour' },
  ];
  // The Devourer: seconds of the run when it arrives (`at`), what each region left behind adds to them (`extra`, and `perk` more for
  // each level of Cold Trail in the workshop), and how its hide works. Closed, it takes `closed` of the damage and heals.
  // Critical hits (`crit`), Black Matter (`dark`) and the Energy Reflector (`bite`) crack it; left alone, it mends by `mend` a second.
  // Full of cracks, it stays open for `open` seconds. The others keep away from it: only `crowd` of them come.
  const DEVOURER = { at: 900, extra: 600, perk: 60, warn: 60, closed: .06, heal: .0022, crit: .011, dark: .035, bite: .05, mend: .055, open: 7, scale: 1.6, crowd: .4 };

  // What opens the way to the boss. Each run draws eight different ones; `first`: it can be the first of all.
  const MISSIONS = {
    beacons: { name: 'Beacons', first: true, text: 'Activate 3 beacons.', goal: 'Beacons', done: 'Beacon' },
    sabotage: { name: 'Sabotage', first: true, text: 'Destroy 3 generators.', goal: 'Generators', done: 'Generator' },
    rescue: { name: 'Rescue', first: true, text: 'Pick up 3 pods and take them to the shuttle. If you are hit, you drop one.', goal: 'Rescued', done: 'Rescue' },
    relay: { name: 'Transmission', text: 'Stay inside the circle of 3 antennas until they finish.', goal: 'Antennas', done: 'Antenna' },
    hunt: { name: 'Hunt', text: 'Take down 3 enemy aces. Each one carries a chest.', goal: 'Aces', done: 'Ace' },
    escort: { name: 'Escort', text: 'Stay with the freighter until the gate. It will not move without you.', goal: 'Legs', done: 'Leg' },
    defend: { name: 'Defense', text: 'Defend 3 repeaters. Hold next to each one until it charges.', goal: 'Repeaters', done: 'Repeater' },
    harvest: { name: 'Harvest', first: true, text: 'Destroy enemies inside the circle of 3 probes.', goal: 'Probes', done: 'Probe' },
    courier: { name: 'Interception', text: 'Take down 3 couriers. They run as soon as they see you.', goal: 'Couriers', done: 'Courier' },
    charge: { name: 'Unstable Cargo', text: 'Take 3 charges to the shuttle, one at a time, before they blow.', goal: 'Charges', done: 'Charge' },
    rifts: { name: 'Rifts', text: 'Close 3 Veil rifts. They only take damage while open.', goal: 'Rifts', done: 'Rift' },
  };
  const ACES = ['Red Fang', 'The Widow', 'Nameless', 'Old Iron', 'Three Moons', 'Southpaw'];

  // Things that happen on the way, one at a time. `life`: seconds. `odds`: weight by region. `good`: it helps the ship.
  const EVENTS = {
    swarm: { name: 'Swarm', text: 'They cross the screen. Find the gap.', life: 9, odds: [3, 3, 3, 3] },
    ring: { name: 'Encircled', text: 'They surround you. Break out.', life: 9, odds: [2, 3, 3, 3] },
    meteors: { name: 'Meteor Shower', text: 'Get out of the circles. They hit enemies too.', life: 13, odds: [1, 4, 0, 1] },
    barrage: { name: 'Orbital Fire', text: 'Get off the marked lines.', life: 11, odds: [2, 2, 0, 2] },
    acid: { name: 'Gastric Juices', text: 'The Star-Eater tries to digest you.', life: 13, odds: [0, 0, 5, 0] },
    storm: { name: 'Ion Storm', text: 'Shields do not recharge. Keep moving.', life: 15, odds: [0, 1, 1, 4] },
    blackout: { name: 'Blackout', text: 'You only see what glows.', life: 16, odds: [3, 1, 1, 1] },
    convoy: { name: 'Convoy', text: 'Three freighters full of credits. All three give a chest.', life: 22, odds: [2, 2, 1, 1], good: true },
    allies: { name: 'Reinforcements', text: 'Two allied fighters cover you.', life: 24, odds: [1, 1.5, 1.5, 1.5], good: true },
    well: { name: 'Gravity Well', text: 'It swallows everything near it. Drag them in, and get away before it bursts.', life: 14, odds: [1.5, 2, 1, 2] },
    ace: { name: 'Rival Ace', text: 'Another Veilfarer wants your cargo. Bring it down for a chest.', life: 32, odds: [1.6, 1.6, 1, 1.6] },
    drop: { name: 'Supply Drop', text: 'Three pods. Reach them before they burn up.', life: 20, odds: [1.5, 1.5, 1.5, 1.5], good: true },
    fever: { name: 'Crystal Tide', text: 'Double experience, and more of them coming.', life: 16, odds: [2, 2, 2, 2], good: true },
  };

  // The doors of a region. `kind`: what opens it. Where they go is in rules/layout.js and what they do, in rules/doors.js.
  const DOORS = {
    pass: { name: 'Access Door', shut: 'It needs an access pass. It is somewhere in this region.', open: 'Pass accepted.', tone: 'gold', c: '#ffc24a' },
    console: { name: 'Sealed Door', shut: 'Find its console and stay next to it.', open: 'The console has unlocked a door.', tone: 'green', c: '#7dffb0' },
    guard: { name: 'Guarded Door', shut: 'It opens when its keeper falls.', open: 'Its keeper has fallen.', tone: 'rose', c: '#ff6a5a' },
    arena: { name: 'Gate of the Arena', shut: '', open: 'The boss is behind it.', tone: 'cyan', c: '#5fdcff' },
  };
  // Units: how near the ship opens a door or is told about it, picks up the pass, and works a console. Seconds: the console, the door sliding, the gates that shut the room of a boss, and between two warnings.
  const DOOR = { near: 120, touch: 30, reach: 96, time: 3, slide: .7, slam: .55, tell: 14 };

  // What makes each ship different in the metal, before its weapons: how fast it is, how much shield it carries, and what it takes.
  //   `speed`: times the common speed. `shield`: cells of CELL points each. `armour`: what every hit loses. `screen`: part of each bullet that its shield turns away.
  //   `mend`: how much faster its shield comes back. `evolved`: the weapon it brings already evolved, that takes no place.
  //   `tier`: from 1 to 4. Without one, ships.js works it out of the bars; here goes the one of whoever is worth more than its bars say.
  const t = (speed, shield, armour = 0, more = {}) => ({ speed, shield, armour, screen: 0, mend: 1, evolved: null, ...more });
  const TRAITS = {
    vanguard: t(1, 1.4, 1), skarrh: t(1.1, 1, 1), solaris: t(1, 1), weaver: t(1, 1.4), prism: t(1.05, 1.6, 0, { mend: 1.3 }), tempest: t(1.12, 1.2), eclipse: t(1.16, 1, 0, { screen: .3 }), cryos: t(1.04, 1.5),
    // The slow ones: they cannot get out of the way, so shots matter less to them.
    bulwark: t(.62, 3, 2, { screen: .65 }), bastion: t(.72, 2.8, 3, { screen: .5 }), magma: t(.74, 1.6, 5), ironbore: t(.8, 1.4, 5), bathy: t(.76, 1.8, 4, { screen: .3 }), grappler: t(.76, 1.4, 5), claw: t(.86, 1.4, 4), loco: t(.88, 1.6, 3), hive: t(.88, 1.6, 2), scrap: t(.92, 1.4, 3), biodome: t(.88, 2.2, 1, { mend: 1.3 }), ark: t(.9, 2, 2), mercy: t(.92, 2.2, 1, { mend: 1.4 }), arsenal: t(.92, 1.2, 2), corsair: t(1.02, 1.2, 3), obsidian: t(.96, 1.4, 3), icebreaker: t(.96, 1.6, 3), leviatan: t(.94, 1.6, 2), nautilus: t(.96, 2, 1),
    // The quick ones: next to nothing between them and the void.
    phantom: t(1.32, .8), seraph: t(1.26, 1), ronin: t(1.26, .8), racer: t(1.5, .7), dragonfly: t(1.36, .8), raven: t(1.3, .8), triplane: t(1.24, 1), mantis: t(1.22, 1.1, 1), helios: t(1.2, 1), prismatic: t(1.12, 1.4), ribbon: t(1.2, 1.1), crane: t(1.24, 1), eagle: t(1.18, 1.2),
    // Those of the shield.
    nacre: t(1.08, 2.4, 0, { mend: 1.8 }), ouroboros: t(.94, 2.4, 0, { mend: 1.3 }), chronos: t(1.02, 1.6, 0, { mend: 1.6 }), legion: t(1.04, 1.8), bubble: t(1, 2.4, 0, { mend: 1.4 }), bloom: t(.98, 1.6, 1), devourer: t(.98, 1, 3, { tier: 3 }), angler: t(1, 1.6, 1), obelisk: t(.96, 2.2, 2), railgun: t(1, 1.2, 1),
    // Those that were bosses.
    ninth: t(.68, 2.6, 4, { screen: .4 }), breaker: t(.74, 1.4, 5), systole: t(1, 1.2, 2), vespera: t(1.28, 1.2, 0, { screen: .2 }), boreal: t(1.08, 1.6, 1), caldera: t(.94, 1.4, 3), dionaea: t(.98, 1.8, 1, { mend: 1.2 }), meridian: t(1, 2, 1), wasp: t(1.3, 1, 1), trench: t(.92, 1.6, 3),
    admiral: t(.64, 2.6, 3, { screen: .5 }), goliath: t(.66, 3, 3, { screen: .3 }), titan: t(.9, 1.6, 3), sentinel: t(1.04, 2.2, 0, { mend: 1.4 }), heart: t(.86, 2, 2, { mend: 1.3 }), umbra: t(1.12, 2, 2),
    // Those of the houses, the peoples and the factions.
    amaranth: t(1.08, 1.8), joric: t(.86, 2.4, 2, { screen: .3 }), kurogane: t(1.18, 1, 1), solari: t(1.06, 2, 0, { mend: 1.3 }), valerius: t(1.04, 2.2, 0, { mend: 1.2 }), volkov: t(1.02, 1.2, 3), kaelen: t(1.04, 2, 1, { screen: .3 }),
    ailuran: t(1.3, 1, 0, { screen: .2 }), bloomstrider: t(1, 1.6, 1, { mend: 1.2 }), celestiari: t(1.2, 1.4, 0, { mend: 1.4 }), ethereal: t(1.22, 1.2), human: t(1.1, 1.4, 1), kryllian: t(.76, 1.6, 5), kryx: t(1.16, 1.2, 1), riftspinner: t(1.06, 1.6, 0, { screen: .2 }), synthetic: t(1.04, 1.6, 1),
    freefleet: t(1.34, 1.2), explorers: t(1.08, 1.8, 1), solara: t(.9, 2, 2, { mend: 1.3 }), commerce: t(.74, 2.4, 3, { screen: .3 }),
    // Those of the endings of the story.
    goshawk: t(1.14, 1.4, 2, { tier: 3 }), swift: t(1.34, 1.2, 0, { screen: .2 }), aeon: t(1, 2, 1, { mend: 1.3 }),
    // Those that come with a weapon already evolved.
    lancer: t(.96, 1, 0, { evolved: 'laser' }), orrery: t(1.02, 1.2, 0, { evolved: 'pearl' }), diamond: t(1.08, 1, 0, { evolved: 'arc', tier: 4 }), singularity: t(1.06, 1, 0, { evolved: 'field' }), rocket: t(1.08, 1.2, 1, { evolved: 'missile' }), dynamo: t(1, 1.2, 0, { evolved: 'pylon' }), comet: t(1.24, .8, 0, { evolved: 'cannon' }),
  };

  // Twenty more ships, with the same fields as those in ships.js. What they do is in rules/fleet.js and what their power looks like in draw/fleet-show.js.
  // How each one opens is a first idea, except Bubblefin's: the author will say what some of them ask for.
  const lost = (id, found, where) => ({ found, unlock: { stat: 'ship_' + id, need: 1, text: `${where}. Follow its signal and break the wall` } }), total = (stat, need, text) => ({ unlock: { stat, need, text } });
  const FLEET2 = {
    bathy: { name: 'Bathysphere', role: 'Deep explorer', tone: 'cyan', hull: 138, speed: .84, damage: 1, start: { mines: 1, cannon: 1 }, bars: [2, 6, 4], passive: 'Pressure hull: thick plates and a bullet screen', power: { name: 'Depth Charges', text: 'Five seconds dropping charges above and below.', life: 5 }, ...lost('bathy', 13, 'Resting on the Abyssal Reef') },
    nacre: { name: 'Nacre', role: 'Living pearl', tone: 'violet', hull: 90, speed: 1.1, damage: 1.02, start: { pearl: 3 }, bars: [5, 3, 4], passive: 'Repairs 10 hull when its shield breaks', power: { name: 'String of Pearls', text: 'Five seconds of pearls that open in a ring and seek enemies.', life: 5 }, ...lost('nacre', 3, 'Drifting in the Veil Storm') },
    arsenal: { name: 'VF-16 Arsenal', role: 'Missile boat', tone: 'orange', hull: 112, speed: .94, damage: 1, start: { missile: 3, cannon: 1 }, bars: [3, 4, 6], passive: 'Explosions deal 15% more damage', power: { name: 'Empty the Racks', text: 'Three seconds of torpedoes, one after another.', life: 3 }, ...total('kills', 10000, 'Destroy 10000 enemies') },
    icebreaker: { name: 'Icebreaker', role: 'Glacier cutter', tone: 'cyan', hull: 106, speed: 1, damage: 1.02, start: { pearl: 1, laser: 1 }, bars: [4, 4, 5], passive: '+35% damage to slowed or frozen enemies', power: { name: 'Shatter', text: 'Four waves of ice that freeze, and a hail of splinters.', life: 4 }, ...lost('icebreaker', 5, 'Frozen in the Crystal Hollow') },
    corsair: { name: 'Corsair', role: 'Privateer', tone: 'orange', hull: 110, speed: 1.02, damage: 1.04, start: { cannon: 3, missile: 1 }, bars: [4, 4, 5], passive: 'Elites and bosses drop twice the cores', power: { name: 'Fire at Will', text: 'Four seconds of cannon volleys from both sides.', life: 4 }, ...lost('corsair', 4, 'Boarded in the Ship Graveyard') },
    biodome: { name: 'Biodome', role: 'Garden ship', tone: 'green', hull: 122, speed: .92, damage: 1, start: { field: 3 }, bars: [3, 5, 3], passive: 'Each repair also charges a quarter of its power', power: { name: 'Pollen Season', text: 'Six seconds: clouds of pollen poison the crowds, and the ship heals.', life: 6 }, ...lost('biodome', 11, 'Rooted in the Orbital Garden') },
    dynamo: { name: 'VF-17 Dynamo', role: 'Coil ship', tone: 'cyan', hull: 98, speed: 1, damage: 1.02, start: { arc: 3 }, bars: [4, 3, 5], passive: 'Every 3 seconds its coil strikes the three nearest enemies', power: { name: 'Thunderhead', text: 'Four seconds of lightning on everyone in sight.', life: 4 }, ...total('ship_dynamo', 1, 'Hidden in a room that is on no map') },
    obsidian: { name: 'Obsidian', role: 'Volcanic fighter', tone: 'orange', hull: 116, speed: .96, damage: 1.06, start: { missile: 1, laser: 1 }, bars: [4, 5, 5], passive: 'Erupts when it is hit and burns everyone nearby', power: { name: 'Eruption', text: 'Five seconds: craters open under the crowds and hot stone rains.', life: 5 }, ...lost('obsidian', 6, 'Cooling in the Precursor Forge') },
    ribbon: { name: 'Mobius', role: 'Endless loop', tone: 'violet', hull: 86, speed: 1.14, damage: 1.04, start: { arc: 1, pearl: 1 }, bars: [6, 2, 5], passive: 'One hit in eight passes through it', power: { name: 'Infinity', text: 'Five seconds: two suns trace an endless loop around the ship.', life: 5 }, ...total('rooms', 3, 'Enter 3 secret rooms') },
    comet: { name: 'VF-18 Comet', role: 'Interceptor', tone: 'cyan', hull: 92, speed: 1.16, damage: 1, start: { cannon: 1, laser: 1 }, bars: [6, 3, 4], passive: '+4% damage for each region left behind', power: { name: 'Meteor Shower', text: 'Four seconds of falling stars.', life: 4 }, ...total('reach', 7, 'Reach region 7 without dying') },
    triplane: { name: 'Red Triplane', role: 'Flying ace', tone: 'cyan', hull: 88, speed: 1.12, damage: 1, start: { cannon: 3 }, bars: [5, 2, 5], passive: '+5% damage every 25 kills without being hit, up to +25%', power: { name: 'Barrel Roll', text: 'Three seconds spinning untouched with every gun open.', life: 3 }, ...total('bosses', 20, 'Defeat 20 bosses') },
    raven: { name: 'Raven', role: 'Silent hunter', tone: 'cyan', hull: 82, speed: 1.18, damage: 1.04, start: { laser: 1, option: 1 }, bars: [6, 1, 5], passive: '+40% damage to enemies with full health', power: { name: 'Storm of Feathers', text: 'Four seconds of black feathers that hunt through walls.', life: 4 }, ...lost('raven', 14, 'Perched in the Eclipse Temple') },
    grappler: { name: 'Grappler', role: 'Demolition tug', tone: 'cyan', hull: 142, speed: .84, damage: 1.02, start: { cannon: 1, field: 1 }, bars: [2, 6, 4], passive: 'Collisions hurt it 40% less and wreck small enemies', power: { name: 'Wrecking Ball', text: 'Five seconds swinging a huge iron ball. It breaks weak walls.', life: 5 }, ...lost('grappler', 1, 'Working alone in the Asteroid Belt') },
    dragonfly: { name: 'Dragonfly', role: 'Light skimmer', tone: 'cyan', hull: 80, speed: 1.2, damage: 1.02, start: { pearl: 1, option: 1 }, bars: [6, 1, 4], passive: 'Bullets that only graze it charge its power', power: { name: 'Gale', text: 'Four seconds of wing beats that throw back enemies and erase bullets.', life: 4 }, ...lost('dragonfly', 12, 'Caught in the Amber Hive') },
    lancer: { name: 'VF-19 Lancer', role: 'Siege lance', tone: 'cyan', hull: 90, speed: .96, damage: 1.06, start: { laser: 3 }, bars: [3, 3, 6], passive: '+25% damage to distant enemies', power: { name: 'Long Lance', text: 'Three seconds of a beam that sweeps up and down through everything.', life: 3.4 }, ...total('wins', 3, 'Reach the Prosperity 3 times') },
    rocket: { name: 'Rocket 57', role: 'Retro pioneer', tone: 'cyan', hull: 104, speed: 1.06, damage: 1, start: { missile: 1, cannon: 1 }, bars: [5, 4, 4], passive: 'Enters each new region with its power charged', power: { name: 'Liftoff', text: 'Three seconds at full thrust, untouchable, over a trail of fire. Lands with a bang.', life: 3 }, ...total('runs', 15, 'Launch 15 runs') },
    mercy: { name: 'Mercy', role: 'Hospital ship', tone: 'cyan', hull: 128, speed: .94, damage: .96, start: { field: 1, option: 1 }, bars: [3, 6, 3], passive: 'Repairs restore 50 hull instead of 30', power: { name: 'Triage', text: 'Repairs 25 hull, and 5 more each second for five seconds. Stuns whoever comes close.', life: 5 }, ...total('healed', 10000, 'Repair 10,000 hull in total') },
    eagle: { name: 'Sun Eagle', role: 'Golden raptor', tone: 'cyan', hull: 96, speed: 1.1, damage: 1.04, start: { cannon: 1, pearl: 1 }, bars: [5, 3, 5], passive: '+1% critical chance per level, up to +20%', power: { name: 'Golden Flock', text: 'Five seconds: eagles of light cross the whole screen.', life: 5 }, ...total('diamonds', 12, 'Install 12 diamond upgrades') },
    racer: { name: 'Pink Bolt', role: 'Racer', tone: 'cyan', hull: 78, speed: 1.28, damage: 1, start: { cannon: 1, arc: 1 }, bars: [6, 1, 4], passive: 'Each level of Engines also makes it fire 5% faster', power: { name: 'Nitro', text: 'Four seconds at double speed, untouchable. The images it leaves behind explode.', life: 4 }, ...total('missions', 30, 'Complete 30 missions') },
    bubble: { name: 'Bubblefin', role: 'Bubble machine', tone: 'cyan', hull: 100, speed: 1, damage: 1.02, start: { pearl: 1, field: 1 }, bars: [4, 4, 4], passive: 'One enemy in twelve pops into extra experience', power: { name: 'Bubble Trap', text: 'Six seconds: enemies float away in bubbles that burst. Touch one to pop it.', life: 6 }, secret: 'Some very old codes still open doors in this hangar.', ...total('code', 1, 'Enter the old code in the hangar') },
  };

  // The ships that were bosses. Each one joins the hangar when its boss falls for the first time, and none is ever adrift.
  // `PRIZES`: ship and boss. The bosses that were already the picture of a ship give that ship; the other sixteen are here, with the same fields
  // as those in ships.js. What they do is in rules/flagships.js. Their names, their powers and their numbers are a first idea: the author will tune them.
  const PRIZES = {
    claw: 'harvester', leviatan: 'gorger', hive: 'mandible', angler: 'shellback', magma: 'crucible', ironbore: 'oldshaft', singularity: 'oracle', cryos: 'observatory', bloom: 'nightbloom', ouroboros: 'orrery', obelisk: 'archivist', loco: 'turbine',
    mantis: 'kryx', scrap: 'colossus', nautilus: 'kraken', prismatic: 'quartz', orrery: 'engine',
    ninth: 'bastion', breaker: 'quebranta', systole: 'sistole', vespera: 'vespera', boreal: 'boreal', caldera: 'caldera', dionaea: 'dionea', meridian: 'meridiano', wasp: 'vespa', trench: 'fosa', admiral: 'almirante', goliath: 'goliath', titan: 'titan', sentinel: 'sentinel', heart: 'heart', umbra: 'hydros',
  };
  // What opened them before: a record from then keeps the ships it had.
  const BEFORE = { claw: ['ship_claw', 1], leviatan: ['ship_leviatan', 1], hive: ['ship_hive', 1], angler: ['ship_angler', 1], magma: ['ship_magma', 1], ironbore: ['ship_ironbore', 1], singularity: ['ship_singularity', 1], cryos: ['done_harvest', 2], bloom: ['ship_bloom', 1], ouroboros: ['ship_ouroboros', 1], obelisk: ['ship_obelisk', 1], loco: ['missions', 12], mantis: ['done_courier', 2], scrap: ['ship_scrap', 1], nautilus: ['ship_nautilus', 1], prismatic: ['done_sabotage', 3], orrery: ['secrets', 24], mercy: ['ship_mercy', 1] };
  // Up to 0.56.2 the Leviathan gave the ship of the Lurker: whoever won it that way keeps it. Since 0.59 the Leviathan gives its own, Umbra.
  const HEIRS = { shellback: 'hydros' };
  // Umbra carries the nine spines of the Leviathan. `each`: the least time, in seconds, between two that light up by themselves. `sigh`: the breath it lets out when all nine are lit.
  // `breath`: the one of its power: when the light has climbed them all, when it ends, and how wide it is to each side. `gap`: between one blow and the next. `mouth`: how far ahead of its middle.
  const SPINES = { n: 9, each: .34, gap: .08, mouth: 29, sigh: { life: .62, wide: 13, dmg: 16 }, breath: { from: 1.1, to: 3.5, wide: 27, dmg: 54 } };
  const prize = id => ({ found: undefined, unlock: { stat: 'beat_' + PRIZES[id], need: 1, text: `Defeat ${FOES[PRIZES[id]].boss}` } });
  const FLAGSHIPS = {
    ninth: { name: 'Bastion IX', role: 'Security gate', tone: 'cyan', hull: 148, damage: 1, start: { cannon: 3, laser: 1 }, bars: [2, 6, 4], passive: '+30% damage to whoever stands right in front of it', power: { name: 'Access Denied', text: 'Five seconds: it scans what is ahead and brings its gates down on it.', life: 5 } },
    breaker: { name: 'Quebranta', role: 'Living quarry', tone: 'orange', hull: 144, damage: 1.02, start: { cannon: 1, mines: 1 }, bars: [2, 6, 5], passive: 'One enemy in seven bursts into rock splinters', power: { name: 'Rockslide', text: 'Four seconds of burning rock that bounces off the walls.', life: 4 } },
    systole: { name: 'Systole', role: 'Fossil predator', tone: 'rose', hull: 112, damage: 1.05, start: { laser: 1, field: 1 }, bars: [4, 4, 6], passive: 'Every twelfth kill sends out a heartbeat that hurts everyone nearby', power: { name: 'Crimson Sweep', text: 'One huge ray that sweeps from the floor to the ceiling.', life: 2.8 } },
    vespera: { name: 'Vespera', role: 'Mirror moth', tone: 'violet', hull: 84, damage: 1.04, start: { arc: 1, option: 1 }, bars: [6, 2, 5], passive: 'Every 2 seconds its prism turns the nearest bullet against them', power: { name: 'Hall of Mirrors', text: 'Five seconds of light that never leaves the screen.', life: 5 } },
    boreal: { name: 'Boreal', role: 'Ice wyrm', tone: 'cyan', hull: 104, damage: 1.02, start: { pearl: 1, arc: 1 }, bars: [4, 4, 5], passive: 'Whoever comes close is slowed down', power: { name: 'Northern Spears', text: 'Four seconds of spears that fall from above and freeze.', life: 4 } },
    caldera: { name: 'Caldera', role: 'Volcanic wyrm', tone: 'orange', hull: 118, damage: 1.06, start: { missile: 1, field: 1 }, bars: [3, 5, 6], passive: 'One hit in eight sets the enemy on fire', power: { name: 'Magma Breath', text: 'Four seconds of fire that rolls forward and stays burning.', life: 4 } },
    dionaea: { name: 'Dionaea', role: 'Three hungry mouths', tone: 'green', hull: 108, damage: 1.02, start: { option: 1, field: 1 }, bars: [4, 4, 5], passive: 'Its critical hits poison', power: { name: 'Feeding Time', text: 'Five seconds: it opens mouths among the crowds. They drag in, digest, and a little comes back as hull.', life: 5 } },
    meridian: { name: 'Meridian', role: 'Solar judge', tone: 'gold', hull: 102, damage: 1, start: { laser: 1, pearl: 1 }, bars: [4, 4, 6], passive: '+3% damage for each minute of the run, up to +30%', power: { name: 'Twelve Strokes', text: 'Four seconds: twelve rays, one for each hour of the dial.', life: 4 } },
    wasp: { name: 'Wasp Queen', role: 'Royal swarm', tone: 'gold', hull: 92, damage: 1.02, start: { option: 3 }, bars: [6, 3, 4], passive: 'One enemy in ten leaves honey that holds the others', power: { name: 'Royal Guard', text: 'Five seconds of stings that seek and poison.', life: 5 } },
    trench: { name: 'The Trench', role: 'Light in the dark', tone: 'green', hull: 124, damage: 1.03, start: { pearl: 1, mines: 1 }, bars: [3, 5, 5], passive: '+35% damage to whoever comes from behind', power: { name: 'Undertow', text: 'Four and a half seconds: a current around it that drags in enemies and swallows bullets.', life: 4.5 } },
    admiral: { name: 'Red Admiral', role: 'Ship of the line', tone: 'orange', hull: 150, damage: 1.02, start: { cannon: 3, missile: 1 }, bars: [1, 6, 6], passive: 'Every 4 seconds its batteries fire three shells at the nearest enemy', power: { name: 'Orbital Barrage', text: 'Four seconds: red rays fall on the thickest crowds.', life: 4 } },
    goliath: { name: 'Iron Goliath', role: 'Dreadnought', tone: 'orange', hull: 150, damage: 1.04, start: { missile: 3 }, bars: [1, 6, 5], passive: 'When its shield breaks, a shock wave clears what is around', power: { name: 'Carpet Bombing', text: 'Four seconds: bombs cross the whole screen, from end to end.', life: 4 } },
    titan: { name: 'Rift Titan', role: 'Beast of the abyss', tone: 'violet', hull: 126, damage: 1.05, start: { field: 3, cannon: 1 }, bars: [3, 5, 6], passive: 'Repairs 25 hull for each elite or boss it kills', power: { name: 'Abyssal Breath', text: 'Three seconds breathing rifts that roll forward and tear what they touch.', life: 3 } },
    sentinel: { name: 'Temporal Sentinel', role: 'Keeper of the hour', tone: 'cyan', hull: 100, damage: 1.03, start: { arc: 1, pearl: 1 }, bars: [4, 4, 5], passive: 'One hit in twenty stops the enemy for a second', power: { name: 'Stopped Clock', text: 'Three and a half seconds: whoever is around it stands still, and each tick hurts.', life: 3.5 } },
    heart: { name: 'Heart of the Devourer', role: 'It still beats', tone: 'rose', hull: 130, damage: 1, start: { field: 1, missile: 1 }, bars: [3, 5, 5], passive: 'Beats faster among many enemies: up to +25% fire rate', power: { name: 'Cardiac Storm', text: 'Five seconds of heartbeats that hurt everyone, erase bullets and repair 3 hull each.', life: 5 } },
    umbra: { name: 'VF-76 Umbra', role: 'Heir of the abyss', tone: 'violet', hull: 128, damage: 1.08, start: { laser: 3, field: 1 }, bars: [5, 5, 6], passive: 'Its kills light its nine spines, one by one. With all nine lit, it breathes', power: { name: 'Nine Spines', text: 'The light climbs from its tail to its crown. Then it opens its mouth.', life: 3.7 } },
  };

  // The ships of the houses, the peoples and the factions of the Veil: one for each. Their pictures roll (art/wings, scripts/wings.py).
  // The same fields as in ships.js; what they do is in rules/houses.js, and what opens them is counted in rules/deeds.js.
  // Their pictures and their identity are the author's. Powers, numbers and conditions are a first idea: the author will tune them.
  const HOUSES = {
    // ── Houses ──
    amaranth: { name: 'Palimpsest', role: 'House Amaranth', tone: 'cyan', hull: 98, damage: 1, start: { pearl: 1, option: 1 }, bars: [4, 3, 4], passive: '+1.5% damage for each different upgrade on board, up to +25%', power: { name: 'Open Archive', text: 'Five seconds: pages of light turn around it, cut whoever comes close and swallow bullets.', life: 5 }, unlock: { stat: 'ship_amaranth', need: 1, text: 'Hidden in a room that is on no map' } },
    joric: { name: 'Watchtower', role: 'House Joric', tone: 'cyan', hull: 126, damage: 1, start: { laser: 1, mines: 1 }, bars: [3, 5, 4], passive: 'Each hit on its shield is answered with a bolt', power: { name: 'Lockdown', text: 'Five seconds: its tower aims at four enemies at once and holds them in place.', life: 5 }, unlock: { stat: 'done_defend', need: 4, text: 'Complete 4 Defense missions' } },
    kurogane: { name: 'Red Edge', role: 'House Kurogane', tone: 'rose', hull: 92, damage: 1.02, start: { cannon: 1, arc: 1 }, bars: [5, 2, 5], passive: 'Each module on board makes it fire 2.5% faster', power: { name: 'Red Gears', text: 'Four and a half seconds: three toothed wheels open in a spiral and saw through everything.', life: 4.5 }, unlock: { stat: 'done_sabotage', need: 3, text: 'Complete 3 Sabotage missions' } },
    solari: { name: 'Diadem', role: 'House Solari', tone: 'cyan', hull: 100, damage: 1.02, start: { laser: 1, option: 1 }, bars: [4, 3, 5], passive: '+20% damage while its shield is whole', power: { name: 'Coronation', text: 'Four seconds: a crown of ten golden rays turns around it.', life: 4 }, unlock: { stat: 'wins', need: 2, text: 'Reach the Prosperity twice' } },
    valerius: { name: 'Reverie', role: 'House Valerius', tone: 'cyan', hull: 94, damage: .98, start: { pearl: 3 }, bars: [4, 3, 5], passive: '+1% damage for every 8 credits gathered in the run, up to +25%', power: { name: 'Pearl Market', text: 'Five seconds of pearls that look for a buyer, and never miss one.', life: 5 }, unlock: { stat: 'credits', need: 1000, text: 'Gather 1,000 credits in total' } },
    volkov: { name: 'Wolf Fang', role: 'House Volkov', tone: 'rose', hull: 118, damage: 1.06, start: { cannon: 3 }, bars: [4, 4, 6], passive: '+25% damage to enemies below half their life', power: { name: 'Red Jaws', text: 'Four seconds: jaws of red light snap shut on the thickest crowds.', life: 4 }, unlock: { stat: 'elites', need: 60, text: 'Destroy 60 elites' } },
    kaelen: { name: 'Concordia', role: 'House Kaelen', tone: 'cyan', hull: 106, damage: .96, start: { option: 1, field: 1 }, bars: [4, 4, 3], passive: 'One hit in twelve leaves the enemy unable to fire', power: { name: 'Ceasefire', text: 'Five seconds: nobody around it can fire, and bullets are erased.', life: 5 }, unlock: { stat: 'done_rescue', need: 4, text: 'Complete 4 Rescue missions' } },
    // ── Peoples ──
    ailuran: { name: 'Penumbra', role: 'Ailuran', tone: 'green', hull: 82, damage: 1.03, start: { missile: 1, arc: 1 }, bars: [6, 2, 5], passive: '+20% critical chance after three seconds without being hit', power: { name: 'Nine Lives', text: 'Three seconds untouchable, while its claws open whoever is near.', life: 3 }, unlock: { stat: 'spree', need: 300, text: 'Destroy 300 enemies without a hit reaching the hull' } },
    bloomstrider: { name: 'Corolla', role: 'Bloomstrider', tone: 'green', hull: 104, damage: .98, start: { field: 1, pearl: 1 }, bars: [4, 3, 4], passive: 'One enemy in ten leaves a flower that hurts the others', power: { name: 'Full Bloom', text: 'Five seconds of petals that open all around, and each ring repairs 2 hull.', life: 5 }, unlock: { stat: 'done_harvest', need: 3, text: 'Complete 3 Harvest missions' } },
    celestiari: { name: 'Aureole', role: 'Celestiari', tone: 'cyan', hull: 90, damage: 1.02, start: { laser: 1, pearl: 1 }, bars: [5, 2, 5], passive: 'When its shield breaks, nothing can touch it for 2 seconds', power: { name: 'Hymn of Dawn', text: 'Four and a half seconds: two wings of light beat, and throw feathers to both sides.', life: 4.5 }, unlock: { stat: 'clean', need: 3, text: 'Defeat 3 bosses without your shield breaking' } },
    ethereal: { name: 'Refraction', role: 'Ethereal', tone: 'violet', hull: 80, damage: 1.04, start: { arc: 1, laser: 1 }, bars: [5, 1, 5], passive: 'Every 7 seconds it is not quite there: the next hit goes through it', power: { name: 'Paths Not Taken', text: 'Five seconds: its echoes fire from where it could have been.', life: 5 }, unlock: { stat: 'done_rifts', need: 3, text: 'Complete 3 Rifts missions' } },
    human: { name: 'Halcyon', role: 'Human', tone: 'cyan', hull: 108, damage: 1.02, start: { cannon: 1, missile: 1 }, bars: [4, 4, 5], passive: 'Too stubborn to die: once in each region, a killing blow leaves it with 1 hull', power: { name: 'Everything We Have', text: 'Four seconds: both cannons and both racks, without stopping.', life: 4 }, unlock: { stat: 'falls', need: 10, text: 'Be shot down 10 times' } },
    kryllian: { name: 'Vise', role: 'Kryllian', tone: 'orange', hull: 138, damage: 1.02, start: { field: 1, mines: 1 }, bars: [2, 6, 4], passive: 'Each hit on the same enemy opens its armor: +2% damage, up to +30%', power: { name: 'Crushing Grip', text: 'Four and a half seconds: two claws of light close ahead, again and again.', life: 4.5 }, unlock: { stat: 'evolved', need: 10, text: 'Evolve 10 weapons in total' } },
    kryx: { name: 'Blood Trail', role: 'Kryx', tone: 'orange', hull: 102, damage: 1.03, start: { missile: 1, field: 1 }, bars: [5, 3, 6], passive: 'Each kill excites it for 4 seconds: up to +25% damage', power: { name: 'Pack Hunt', text: 'Five seconds: three beasts of light go from prey to prey.', life: 5 }, unlock: { stat: 'done_hunt', need: 4, text: 'Complete 4 Hunt missions' } },
    riftspinner: { name: 'Long Thread', role: 'Rift Spinner', tone: 'violet', hull: 94, damage: 1, start: { arc: 3 }, bars: [4, 2, 5], passive: 'One hit in fifteen ties the enemy to another two, and lightning runs along the thread', power: { name: 'Great Web', text: 'Five seconds: threads run from crowd to crowd. They cut and hold.', life: 5 }, unlock: { stat: 'fused', need: 5, text: 'Fuse 5 pairs in total' } },
    synthetic: { name: 'Vector', role: 'Synthetic', tone: 'cyan', hull: 96, damage: 1, start: { laser: 3 }, bars: [4, 3, 6], passive: 'It learns: +1% damage for every 120 enemies destroyed, up to +25%', power: { name: 'Convergence', text: 'Three and a half seconds: its two rails join in one ray that burns all that is ahead.', life: 3.5 }, unlock: { stat: 'level', need: 50, text: 'Reach level 50 in one run' } },
    // ── Factions ──
    freefleet: { name: 'Starwake', role: 'Free Fleet', tone: 'cyan', hull: 96, damage: 1.02, start: { cannon: 1, option: 1 }, bars: [6, 3, 5], passive: 'The faster it flies, the harder it hits: up to +20%', power: { name: 'Golden Wake', text: 'Four and a half seconds: whatever crosses its trail burns.', life: 4.5 }, unlock: { stat: 'drifts', need: 5, text: 'Enter the Slipstream 5 times' } },
    explorers: { name: 'Meridiana', role: "Explorers' Guild", tone: 'cyan', hull: 104, damage: 1, start: { option: 1, missile: 1 }, bars: [4, 3, 4], passive: '+4% damage for each secret found in the run, up to +28%', power: { name: 'Four Winds', text: 'Four seconds: whirlwinds leave towards the four points of the compass.', life: 4 }, unlock: { stat: 'regions', need: 40, text: 'Enter 40 regions in total' } },
    solara: { name: 'First Light', role: 'Solara Compact', tone: 'orange', hull: 120, damage: 1, start: { field: 1, laser: 1 }, bars: [3, 5, 4], passive: 'Its power charges by itself, little by little', power: { name: 'Solar Harvest', text: 'Four and a half seconds: it gathers the bullets around it and gives them back as light.', life: 4.5 }, unlock: { stat: 'minutes', need: 30, text: 'Last 30 minutes in one run' } },
    commerce: { name: 'True Balance', role: 'Stellar Commerce Guild', tone: 'cyan', hull: 142, damage: .98, start: { mines: 1, missile: 1 }, bars: [2, 6, 4], passive: 'Each chest it opens also repairs 25 hull', power: { name: 'Express Delivery', text: 'Four seconds: it drops its cargo on both sides, and the cargo explodes.', life: 4 }, unlock: { stat: 'chests', need: 40, text: 'Open 40 chests in total' } },
  };

  // The three ships of the story: one for each of its endings. Until then they are three shadows in the hangar, and nothing says which ending.
  // The same fields as in ships.js; what they do is in rules/endings.js. Their pictures are the author's (package VeilFarers-Historia: Azor, Vencejo and Eon).
  // `ENDINGS`: ship and ending. Their names, their powers and their numbers are a first idea: the author will tune them.
  const ENDINGS = { goshawk: 'home', swift: 'order', aeon: 'box' };
  const won = id => ({ stat: 'end_' + ENDINGS[id], need: 1, text: 'Reach one of the three endings of the story' });
  const TROPHIES = {
    goshawk: { name: 'Goshawk', role: 'Interceptor', tone: 'orange', hull: 104, damage: 1.03, start: { cannon: 1, missile: 1 }, bars: [5, 3, 5], passive: '+1.5% damage for each enemy close by, up to +24%', power: { name: 'Stoop', text: 'Four seconds: golden blades dive from above on the thickest crowds.', life: 4 }, unlock: won('goshawk') },
    swift: { name: 'Swift', role: 'Duelist', tone: 'cyan', hull: 88, damage: 1.03, start: { laser: 1, cannon: 1 }, bars: [6, 2, 5], passive: 'The first hit on an enemy that is still whole deals 50% more', power: { name: 'Scissors', text: 'Three and a half seconds: two long blue beams open and close ahead.', life: 3.5 }, unlock: won('swift') },
    aeon: { name: 'Aeon', role: 'Precursor relic', tone: 'violet', hull: 100, damage: 1, start: { pearl: 1, field: 1 }, bars: [4, 3, 6], passive: '+1% damage for each minute of the run, up to +30%', power: { name: 'Quiet Hour', text: 'Five seconds: nothing near it moves. When time comes back, it comes back all at once.', life: 5 }, unlock: won('aeon') },
  };

  // The ships. `start`: weapons it brings. `bars`: speed, armour and fire on the title screen, from 1 to 6.
  // `power` takes the place of the Nova: it is charged with Hope. `unlock`: what has to be reached, over all the games.
  // A ship with `secret` shows only that hint until it opens. A ship with `found` waits adrift in that region, behind a wall that breaks, one in each game. The others open with totals or missions (`done_` and the mission).
  // Those of data/flagships.js open when their boss falls: that replaces the `found` and the `unlock` written here.
  const SHIPS = {
    vanguard: { name: 'VF-01 Vanguard', role: 'Balanced', tone: 'cyan', hull: 100, speed: 1, damage: 1, start: { cannon: 1 }, bars: [4, 3, 3], passive: '+10% experience', power: { name: 'Nova', text: 'Clears the screen of bullets and damages everyone.', life: 0 } },
    skarrh: { name: 'Crimson Skarrh', role: 'Assault', tone: 'gold', hull: 92, speed: 1.08, damage: 1.08, start: { cannon: 1, option: 3 }, bars: [4, 2, 4], passive: '+8% critical chance', power: { name: 'Broadside', text: 'Three seconds of fire in every direction.', life: 3.2 } },
    bastion: { name: 'VF-02 Bastion', role: 'Heavy armor', tone: 'gold', hull: 120, speed: .84, damage: .94, start: { cannon: 3 }, bars: [2, 6, 3], passive: 'Its bullet screen takes half the strength from every shot', power: { name: 'Aegis', text: 'Invulnerable for four seconds. Reflects bullets and rams.', life: 4 }, unlock: { stat: 'boss0', need: 1, text: 'Defeat the boss of Threshold Station' } },
    phantom: { name: 'VF-03 Phantom', role: 'Speed and stealth', tone: 'green', hull: 80, speed: 1.22, damage: 1.12, start: { laser: 6 }, bars: [6, 1, 4], passive: 'Twice as long safe after a hit', power: { name: 'Phantom Jump', text: 'Vanishes for five seconds and deals double damage.', life: 5 }, unlock: { stat: 'ship_phantom', need: 1, text: 'Hidden in a room that is on no map' } },
    solaris: { name: 'VF-04 Solaris', role: 'Thermal attack', tone: 'gold', hull: 84, speed: 1, damage: 1.18, start: { missile: 6 }, bars: [4, 2, 6], passive: '+20% area', power: { name: 'Flare', text: 'A ring of fire burns everything and melts bullets.', life: 5 }, unlock: { stat: 'boss1', need: 1, text: 'Defeat the boss of the Asteroid Belt' } },
    weaver: { name: 'VF-05 Void Weaver', role: 'Void biology', tone: 'violet', hull: 100, speed: 1, damage: 1.05, start: { field: 6, cannon: 1 }, bars: [4, 3, 4], passive: 'Repairs 1 hull every 12 kills', power: { name: 'Abyss', text: 'A black hole pulls everyone in and bursts.', life: 3.2 }, unlock: { stat: 'kills', need: 4000, text: 'Destroy 4000 enemies' } },
    prism: { name: 'VF-06 Star Prism', role: 'Crystal technology', tone: 'cyan', hull: 90, speed: 1.05, damage: 1, start: { arc: 6 }, bars: [5, 3, 4], passive: 'Rare upgrades twice as often', power: { name: 'Stasis', text: 'Stops time for four and a half seconds. You keep going.', life: 4.5 }, unlock: { stat: 'wins', need: 1, text: 'Reach the Prosperity' } },
    tempest: { name: 'VF-07 Tempest', role: 'Storm fighter', tone: 'cyan', hull: 90, speed: 1.1, damage: 1.02, start: { arc: 3, cannon: 1 }, bars: [5, 2, 4], passive: 'Its arcs jump to two more enemies', power: { name: 'Overload', text: 'Four seconds of lightning at anything that comes close.', life: 4 }, found: 0, unlock: { stat: 'ship_tempest', need: 1, text: 'Adrift in Threshold Station. Follow its signal and break the wall' } },
    ironbore: { name: 'VF-08 Ironbore', role: 'Heavy drill', tone: 'orange', hull: 125, speed: .86, damage: 1, start: { cannon: 1, missile: 1 }, bars: [2, 6, 4], passive: 'Breaks cracked walls on contact. +25% damage to elites and bosses', power: { name: 'Ram', text: 'A three-second charge through enemies and weak walls, taking no damage.', life: 3 }, found: 1, unlock: { stat: 'ship_ironbore', need: 1, text: 'Buried in the Asteroid Belt. Follow its signal and break the wall' } },
    bloom: { name: 'Wandering Bloom', role: 'Living ship', tone: 'gold', hull: 104, speed: .98, damage: 1, start: { missile: 3, field: 1 }, bars: [4, 4, 3], passive: 'Repairs 1 hull every 4 seconds', power: { name: 'Blossom', text: 'Repairs 35 hull and scatters seeds in every direction.', life: 1.2 }, found: 2, unlock: { stat: 'ship_bloom', need: 1, text: 'Trapped inside the Star-Eater. Follow its signal and break the wall' } },
    ouroboros: { name: 'Ouroboros', role: 'Precursor relic', tone: 'violet', hull: 100, speed: .94, damage: 1.04, start: { pearl: 3, field: 1 }, bars: [3, 4, 4], passive: '+60% reach for pulling in crystals', power: { name: 'Horizon', text: 'Six seconds inside a sphere that swallows bullets and pushes everyone away.', life: 6 }, found: 3, unlock: { stat: 'ship_ouroboros', need: 1, text: 'Lost in the Veil Storm. Follow its signal and break the wall' } },
    bulwark: { name: 'USC Bulwark', role: 'Carrier', tone: 'orange', hull: 150, speed: .76, damage: .94, start: { option: 6 }, bars: [1, 6, 4], passive: 'Fits seven modules instead of six', power: { name: 'Open Hangars', text: 'Launches four fighters that fight by your side for twelve seconds.', life: 12 }, unlock: { stat: 'done_escort', need: 2, text: 'Complete 2 Escort missions' } },
    eclipse: { name: 'VF-09 Eclipse', role: 'Electronic warfare', tone: 'violet', hull: 84, speed: 1.14, damage: 1.02, start: { option: 1, laser: 1 }, bars: [5, 2, 4], passive: 'Enemy bullets fly 15% slower', power: { name: 'Jamming', text: 'Enemy bullets become yours. Nobody fires for five seconds.', life: 5 }, unlock: { stat: 'done_relay', need: 2, text: 'Complete 2 Transmission missions' } },
    cryos: { name: 'VF-10 Cryos', role: 'Ice fighter', tone: 'cyan', hull: 92, speed: 1.04, damage: 1, start: { cannon: 3, pearl: 1 }, bars: [5, 3, 4], passive: 'One hit in five slows the enemy', power: { name: 'Blizzard', text: 'Five seconds of cold: everything is slow but you.', life: 5 }, unlock: { stat: 'done_harvest', need: 2, text: 'Complete 2 Harvest missions' } },
    seraph: { name: 'VF-11 Seraph', role: 'Light interceptor', tone: 'cyan', hull: 86, speed: 1.18, damage: 1, start: { cannon: 3, option: 1 }, bars: [6, 2, 4], passive: 'Repairs 20 hull on level up instead of 6', power: { name: 'Wings of Light', text: 'Five seconds of feathers of light that seek enemies.', life: 5 }, unlock: { stat: 'done_rescue', need: 2, text: 'Complete 2 Rescue missions' } },
    ronin: { name: 'VF-12 Ronin', role: 'Duelist', tone: 'cyan', hull: 80, speed: 1.16, damage: 1.06, start: { cannon: 1, arc: 1 }, bars: [6, 1, 5], passive: 'Critical hits deal triple damage', power: { name: 'Thousand Cuts', text: 'Jumps from prey to prey and cuts them down.', life: 1.9 }, unlock: { stat: 'done_hunt', need: 2, text: 'Complete 2 Hunt missions' } },
    devourer: { name: 'Kryx Devourer', role: 'Biomechanical beast', tone: 'green', hull: 108, speed: .96, damage: 1.04, start: { laser: 3, cannon: 1 }, bars: [4, 4, 5], passive: 'The less hull it has, the harder it hits: up to +50%', power: { name: 'Green Breath', text: 'Three seconds of a huge beam straight ahead.', life: 3 }, secret: 'Something hunts whoever stays too long in the Veil.', unlock: { stat: 'devourer', need: 1, text: 'Kill the Devourer' } },
    scrap: { name: 'Scrapper', role: 'Built from wrecks', tone: 'orange', hull: 112, speed: .92, damage: 1.02, start: { laser: 1, missile: 1 }, bars: [3, 5, 4], passive: '+40% cores', power: { name: 'Electromagnet', text: 'Four seconds: enemy bullets turn into experience and every pickup flies to you.', life: 4 }, found: 15, unlock: { stat: 'ship_scrap', need: 1, text: 'Seized in the Data Vault. Follow its signal and break the wall' } },
    magma: { name: 'USC Forge', role: 'Flying foundry', tone: 'orange', hull: 135, speed: .82, damage: 1.02, start: { missile: 1, field: 1 }, bars: [2, 6, 4], passive: 'Whoever sticks to it burns', power: { name: 'Lava Flow', text: 'Six seconds leaving a trail of lava that burns whoever touches it.', life: 6 }, found: 1, unlock: { stat: 'ship_magma', need: 1, text: 'Buried in the Asteroid Belt. Follow its signal and break the wall' } },
    hive: { name: 'Kryx Hive', role: 'Biomechanical nest', tone: 'gold', hull: 116, speed: .9, damage: 1, start: { option: 3, field: 1 }, bars: [3, 5, 4], passive: 'Wingmen fire 25% faster', power: { name: 'Swarm', text: 'Releases ten wasps that chase enemies for eight seconds.', life: 8 }, found: 12, unlock: { stat: 'ship_hive', need: 1, text: 'Sealed in the Amber Hive. Follow its signal and break the wall' } },
    leviatan: { name: 'Leviathan', role: 'Abyssal predator', tone: 'cyan', hull: 118, speed: .96, damage: 1.02, start: { arc: 1, pearl: 1 }, bars: [4, 5, 4], passive: 'Finishes off small enemies below 20% health', power: { name: 'Abyssal Song', text: 'Three seconds of waves that push and shatter what is ahead.', life: 3 }, found: 13, unlock: { stat: 'ship_leviatan', need: 1, text: 'Sunk in the Abyssal Reef. Follow its signal and break the wall' } },
    singularity: { name: 'Singularity', role: 'Gravity fighter', tone: 'rose', hull: 90, speed: 1.06, damage: 1.05, start: { field: 3, cannon: 1 }, bars: [5, 2, 5], passive: 'One enemy in ten implodes when it dies', power: { name: 'Three Black Suns', text: 'Three black holes circle you and swallow bullets and enemies.', life: 4.5 }, found: 5, unlock: { stat: 'ship_singularity', need: 1, text: 'Lost in the Crystal Hollow. Follow its signal and break the wall' } },
    railgun: { name: 'VF-13 Railgun', role: 'Rail cannon', tone: 'cyan', hull: 94, speed: 1, damage: 1.08, start: { laser: 3 }, bars: [4, 3, 6], passive: 'Shots pierce one more enemy', power: { name: 'Rail Shot', text: 'Three shots that pierce everything, walls included.', life: 1.6 }, unlock: { stat: 'done_defend', need: 2, text: 'Complete 2 Defense missions' } },
    mantis: { name: 'VF-14 Mantis', role: 'Close combat', tone: 'green', hull: 98, speed: 1.14, damage: 1.02, start: { cannon: 1, field: 1 }, bars: [6, 3, 5], passive: '+30% damage to nearby enemies', power: { name: 'Scythes', text: 'Three seconds of huge slashes on both sides.', life: 3 }, unlock: { stat: 'done_courier', need: 2, text: 'Complete 2 Interception missions' } },
    chronos: { name: 'Chronos', role: 'Clockwork engine', tone: 'cyan', hull: 96, speed: 1.02, damage: 1, start: { pearl: 1, cannon: 1 }, bars: [4, 3, 4], passive: 'Power charges 25% sooner', power: { name: 'Rewind', text: 'Returns to where you were five seconds ago, with the hull you had. Everyone else stands still.', life: 2.6 }, unlock: { stat: 'done_charge', need: 2, text: 'Complete 2 Unstable Cargo missions' } },
    helios: { name: 'VF-15 Helios', role: 'Solar sailer', tone: 'gold', hull: 88, speed: 1.12, damage: 1.02, start: { missile: 1, laser: 1 }, bars: [5, 2, 5], passive: 'Fires 15% faster with a full hull', power: { name: 'Solar Eruption', text: 'Five seconds of flares that sweep everything nearby.', life: 5 }, unlock: { stat: 'done_beacons', need: 3, text: 'Complete 3 Beacons missions' } },
    prismatic: { name: 'Quartz Wing', role: 'Crystal resonance', tone: 'rose', hull: 88, speed: 1.1, damage: 1.02, start: { arc: 1, laser: 1 }, bars: [5, 2, 5], passive: '+10% critical chance', power: { name: 'Refraction', text: 'Four seconds of six beams turning around you.', life: 4 }, unlock: { stat: 'done_sabotage', need: 3, text: 'Complete 3 Sabotage missions' } },
    ark: { name: 'Green Ark', role: 'Wandering greenhouse', tone: 'green', hull: 124, speed: .94, damage: 1, start: { field: 1, option: 1 }, bars: [3, 5, 3], passive: 'Some enemies drop repairs', power: { name: 'Roots', text: 'Five seconds: ties down the enemies around you and drains them.', life: 5 }, found: 11, unlock: { stat: 'ship_ark', need: 1, text: 'Overgrown in the Orbital Garden. Follow its signal and break the wall' } },
    claw: { name: 'Scrap Crab', role: 'Salvage tug', tone: 'orange', hull: 132, speed: .9, damage: 1.02, start: { missile: 1, cannon: 1 }, bars: [3, 6, 4], passive: 'Credits count double', power: { name: 'Pincers', text: 'Four seconds: grabs enemies one after another and smashes them in front of you.', life: 4.5 }, found: 4, unlock: { stat: 'ship_claw', need: 1, text: 'Adrift in the Ship Graveyard. Follow its signal and break the wall' } },
    angler: { name: 'Abyss', role: 'Deep-sea hunter', tone: 'cyan', hull: 110, speed: 1, damage: 1.04, start: { pearl: 3, arc: 1 }, bars: [4, 4, 5], passive: 'Its lure shows secrets on the map', power: { name: 'Jaws', text: 'Bites whatever is ahead. Each prey repairs its hull.', life: 4 }, found: 13, unlock: { stat: 'ship_angler', need: 1, text: 'Sunk in the Abyssal Reef. Follow its signal and break the wall' } },
    nautilus: { name: 'Nautilus', role: 'Biomechanical cephalopod', tone: 'violet', hull: 114, speed: .98, damage: 1.02, start: { arc: 1, field: 1 }, bars: [4, 4, 4], passive: 'When hit, its ink slows everyone and erases bullets', power: { name: 'Tentacles', text: 'Five seconds: six tentacles strike and drag the nearest enemies.', life: 5 }, found: 14, unlock: { stat: 'ship_nautilus', need: 1, text: 'Moored in the Eclipse Temple. Follow its signal and break the wall' } },
    obelisk: { name: 'Obelisk', role: 'Precursor relic', tone: 'cyan', hull: 104, speed: 1, damage: 1, start: { laser: 1, pearl: 1 }, bars: [4, 4, 4], passive: '+2.5% damage for each mission goal completed', power: { name: 'Judgment', text: 'Four seconds: columns of light fall on the strongest enemies.', life: 4 }, found: 6, unlock: { stat: 'ship_obelisk', need: 1, text: 'Asleep in the Precursor Forge. Follow its signal and break the wall' } },
    orrery: { name: 'Astrolabe', role: 'Celestial machine', tone: 'gold', hull: 96, speed: 1.02, damage: 1, start: { pearl: 3 }, bars: [4, 3, 4], passive: 'You choose from four upgrades instead of three', power: { name: 'Alignment', text: 'Six seconds with five planets in orbit that crush everything.', life: 6 }, unlock: { stat: 'secrets', need: 24, text: 'Find 24 secrets' } },
    loco: { name: 'Void Express', role: 'Star locomotive', tone: 'orange', hull: 128, speed: .9, damage: 1, start: { missile: 1, laser: 1 }, bars: [3, 5, 5], passive: 'Builds up steam: up to +30% speed and damage while it is not hit', power: { name: 'Full Steam', text: 'A five-second charge, taking no damage, with six cars behind that run enemies over.', life: 5 }, unlock: { stat: 'missions', need: 12, text: 'Complete 12 missions' } },
    crane: { name: 'White Crane', role: 'Folding fighter', tone: 'gold', hull: 84, speed: 1.16, damage: 1.04, start: { cannon: 3 }, bars: [6, 2, 5], passive: 'Critical hits charge its power', power: { name: 'Thousand Folds', text: 'Four seconds: eight blades spin out and back around you.', life: 4 }, unlock: { stat: 'bosses', need: 10, text: 'Defeat 10 bosses' } },
    legion: { name: 'Legion', role: 'Modular swarm', tone: 'violet', hull: 100, speed: 1.04, damage: 1.02, start: { option: 3, arc: 1 }, bars: [4, 4, 4], passive: 'Below half hull: +25% speed and fire rate', power: { name: 'Dispersion', text: 'Five seconds: splits into eight modules joined by cutting lightning.', life: 5 }, unlock: { stat: 'kinds', need: 11, text: 'Complete one mission of each kind' } },
    diamond: { name: 'Diamond', role: 'Mythic', tone: 'rose', hull: 92, speed: 1.08, damage: 1.06, start: { laser: 1, arc: 1 }, bars: [5, 3, 6], passive: 'The diamond chest shows up ten times as often', power: { name: 'Spectrum', text: 'Four seconds: seven beams of color that pierce everything.', life: 4 }, unlock: { stat: 'diamonds', need: 5, text: 'Install 5 diamond upgrades' } },
    ...FLEET2,
    ...FLAGSHIPS,
    ...HOUSES,
    ...TROPHIES,
  };
  for (const id in PRIZES) Object.assign(SHIPS[id], prize(id));
  // Its speed, its shield and its armour are in traits.js. The bars of the hangar, from 1 to 6, come from them: speed, hull, shield and attack.
  // Its tier, from 1 to 4, is the sum of the four, and two more if it comes with an evolved weapon: from 13 on it is the second one, from 15 the third, and from 18 the fourth.
  const SHIP_MARKS = [13, 15, 18]; const tierBy = s => 1 + SHIP_MARKS.filter(n => s.bars.reduce((a, b) => a + b, s.evolved ? 2 : 0) >= n).length;
  const mark = (v, a, b) => Math.max(1, Math.min(6, Math.round(1 + (v - a) / (b - a) * 5)));
  for (const [id, s] of Object.entries(SHIPS)) { Object.assign(s, TRAITS[id]); s.bars = [mark(s.speed, .62, 1.4), mark(s.hull, 78, 150), mark(s.shield * (1 + s.screen), .7, 4), s.bars[2]]; s.tier ??= tierBy(s); }

  // A ship adrift is only a silhouette until it is touched. Then a light crosses it: seconds it takes (`at`, with time almost stopped)
  // and when it leaves for the hangar (`leave`). A ship already found is not on the map any more: its place holds the cores.
  const UNVEIL = { at: .55, leave: 2.6, slow: .35 };
  // What is said when it is seen at last. One of each list, never the same twice in a row.
  const FOUND_WORDS = [
    'This is not the ship you were looking for. It will do.', 'The ship you seek is not in this galaxy. This one is.', 'Engine still warm. Nobody aboard.', 'It has been waiting longer than you have been alive.', 'Somebody left the keys in. Nobody left the crew.',
    'Wrong ship. Right time.', 'Its log ends with your name.', 'Law of the Veil: whoever finds it, flies it.', 'You came for the Prosperity. This came for you.',
  ];
  const WRECK_WORDS = ['The ship you seek is not in this galaxy.', 'Sorry, pilot. Your ship is in another galaxy.', 'You already took the good one.', 'This one will never fly again. Its cores will.', 'Not this one. Not here. Keep looking.'];

  // The workshop: what is bought between games with cores, and stays. `each`: what one level gives; `cost`: of the first level, and each one costs more.
  // What each level of the ship gives by itself in a run: hull, and this part more damage, speed and resistance (`each`). The workshop takes each of the three to 2 % and to 3 %. `fastest`: the most speed that comes from it.
  const RAISE = { hull: 2, each: .01, fastest: 1 };
  const PERKS = {
    hull: { name: 'Hull', say: '+10 hull', max: 5, cost: 8 }, armour: { name: 'Armor', say: '−1 damage taken per hit', max: 4, cost: 14 }, shield: { name: 'Shields', say: '+1 shield cell', max: 2, cost: 45 }, regen: { name: 'Repair', say: '+1 hull every 10 seconds', max: 3, cost: 18 },
    damage: { name: 'Base Damage', say: '+6% damage', max: 5, cost: 12 }, haste: { name: 'Fire Rate', say: '−4% reload time', max: 5, cost: 12 }, crit: { name: 'Critical', say: '+3% critical chance', max: 5, cost: 10 }, critical: { name: 'Critical Damage', say: '+20% critical damage', max: 3, cost: 16 },
    area: { name: 'Area', say: '+5% area', max: 4, cost: 10 }, speed: { name: 'Engines', say: '+4% speed', max: 3, cost: 10 }, magnet: { name: 'Magnet', say: '+25% reach', max: 4, cost: 6 }, learn: { name: 'Learning', say: '+5% experience', max: 4, cost: 12 },
    luck: { name: 'Luck', say: '+20% rare upgrades', max: 3, cost: 18 }, hope: { name: 'Hope', say: 'Power charges 10% sooner', max: 3, cost: 14 }, reroll: { name: 'Reroll', say: 'One free reroll per run', max: 3, cost: 9 }, greed: { name: 'Prospecting', say: '+15% cores', max: 3, cost: 15 }, trail: { name: 'Cold Trail', say: '+1 minute per region until the Devourer', max: 5, cost: 10 }, revive: { name: 'Second Life', say: 'Once per run, return with half hull', max: 1, cost: 90 },
    // What the ship gains with every level of a run, from 1 % to 3 %.
    rise_damage: { name: 'Rising Damage', say: '+1% more damage with every ship level', max: 2, costs: [80, 200] }, rise_speed: { name: 'Rising Speed', say: '+1% more speed with every ship level', max: 2, costs: [80, 200] }, rise_armour: { name: 'Rising Resistance', say: '+1% more resistance with every ship level', max: 2, costs: [80, 200] },
    // Room for one more thing, weapon or module, on top of what the ship can carry.
    slots: { name: 'Hardpoints', say: '+1 weapon or module on board', max: 5, costs: [50, 100, 200, 400, 800] },
  };
  const perkCost = (id, level) => PERKS[id].costs?.[level] ?? Math.round(PERKS[id].cost * (1 + level * .8));
  // Cores that each thing leaves. They are kept even when the ship is lost.
  const CORES = { elite: 3, boss: 12, step: 1, mission: 4, wreck: 10, champ: .3, devourer: 60 };

  // The tier of everything that can be flown or carried, from 1 to 4: blue, purple, gold and diamond, the same colours as the rarities. The screens draw a thin border with it (styles/tiers.css).
  // Ships: `tier` in ships.js, out of their four bars, unless traits.js says another one.
  // Weapons and modules bring theirs (arsenal.js). What is evolved is one above its weapon, and an evolution, one above the best of its two parts.
  // The permanent upgrades, of the workshop and of the bench of the story: by what one of their levels costs, on average.
  const TOP_TIER = 4, ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'], PERK_MARKS = [27, 41, 101]; // from this price on, tier 2, 3 and 4
  const known$1 = new Map(), work = id => id.startsWith('evo_') ? 1 + (WEAPONS[id.slice(4)].tier || 1) : FUSIONS[id] ? 1 + Math.max(...FUSIONS[id].of.map(gradeOf)) : (WEAPONS[id] || MODULES[id])?.tier || 1;
  function gradeOf(id) { if (!known$1.has(id)) known$1.set(id, Math.min(TOP_TIER, work(id))); return known$1.get(id); }
  const perkGrade = id => { const { max } = PERKS[id]; let all = 0; for (let i = 0; i < max; i++) all += perkCost(id, i); return 1 + PERK_MARKS.filter(n => all / max >= n).length; };

  // The workshop of the story: Tikka's bench. It opens when the ship is lost and between one region and the next, and it is paid with gate tokens, which only exist in the story.
  // What is bought there stays for every run of the story, on top of what the other workshop gives: its names, words and pictures are those of PERKS.
  // Each one: how many levels, and what the first one costs. Every level after it costs `BENCH_RISE` more of the same.
  const BENCH = { hull: [5, 5], armour: [2, 10], shield: [1, 24], regen: [2, 11], damage: [5, 6], haste: [5, 6], crit: [3, 6], area: [3, 5], speed: [3, 6], magnet: [3, 4], learn: [4, 6], luck: [2, 11] }, BENCH_RISE = .6;
  // The weapons that the way opens in the other modes, one by one. What each one costs, by its Mark.
  const ARMS_COST = [0, 0, 8, 12, 18];
  // Where the tokens come from. In the story everything that leaves cores leaves the same tokens; besides, any enemy may carry one (`odds`), and so does each thing that is done for somebody.
  const TOKENS = { odds: .012, step: 4, mission: 7 };

  const ITEMS = {
    module: { name: 'Module', weight: 4 }, repair: { name: 'Repair', weight: 3 }, pulse: { name: 'Magnetic Pulse', weight: 2 }, overdrive: { name: 'Overdrive', weight: 2.5 },
  };
  // One for each region, in the order of regions.js.
  const LOGS = [
    'Log of the Prosperity, day 1. We brought an artifact aboard. It is not in any catalog.',
    'Log of the Prosperity, day 1. Lisa Park says she already fixed this same engine today.',
    'Log of the Prosperity, day 1. The clocks read the same time as yesterday. As always.',
    'Log of the Prosperity, day 1. If anyone reads this: do not rescue us twice.',
    'Log of the Prosperity, day 1. We passed a graveyard of ships. One of them has our name.',
    'Log of the Prosperity, day 1. The crystal hums at night. The cook hums along and does not notice.',
    'Log of the Prosperity, day 1. A machine asked for our orders. We gave it the ones it gave us yesterday.',
    'Log of the Prosperity, day 1. Something follows us. It is always fifteen minutes behind.',
  ];

  // The secret rooms: what no map shows until a wall that breaks has been broken. Nothing of what the region asks for is ever in them.
  // `sides`: chances that there is one over the arena, and one under it. `holds`: how often each thing is at the end. `rooms`: chances of a second room and of a third.
  // `blind`: how many of the walls that lead in look like any other wall until something hits them; the rest show their cracks. Those between two rooms always show them.
  // `boss`: only from this leg on. `prize`: what waits at the end of one, two and three rooms.
  const SECRET = { sides: [.6, .45], holds: { chest: .5, ship: .17, portal: .15, boss: .18 }, rooms: [.65, .5], blind: .4, boss: 1, prize: [['relic'], ['relic', 'chest'], ['jewel', 'chest']], spoils: 'jewel', cores: 3 };
  // Who may be waiting in one: the bosses of other regions whose body needs no hall of its own.
  const LURKERS = ['goliath', 'colossus', 'kraken', 'titan', 'quartz', 'sentinel', 'engine'];
  // The ships that are only there, and what opened them before: whoever had them keeps them.
  const HIDDEN = { phantom: 8, amaranth: 20, dynamo: 40 };

  // The long throat: the secret stage behind one of the walls of the Star-Eater (rules/throat.js). A single way, longer than any other passage, with a row of teeth along its floor and another along its ceiling.
  // `from`, `to`: tiles where the rows begin and end; before them the ship comes in, and after them there is a chamber with the way out, `out` tiles further on. `half`: half of its height. `wide`: the same before and after the rows.
  // `sway`: how it winds, in waves of [tiles up and down, radians for each tile]. `calm`: tiles that it takes to begin and to stop winding.
  // Once the ship is in, the teeth shut one after another behind it, from the first one on, and they stay shut: shots do nothing to them. `share`: how fast that goes, in parts of the speed of the ship, so that it is the same race for all of them. `lead`: units behind the entrance where it begins.
  // It never goes past the ship: what is ahead is always open, so that nobody is locked in. Whoever stops or turns back is bitten, again and again.
  const THROAT = { from: 26, to: 186, out: 18, half: 7.5, wide: 12, sway: [[7, .055], [2, .15]], calm: 22, share: .92, lead: 90 };

  // The amplifiers: they take no place on board, and each level multiplies the one before, so two of them come to about twice as much: from 1 % up to 512 %.
  const AMP_TOP = 20, ampGain = n => n > 0 ? 2 ** ((n - 1) * 9 / (AMP_TOP - 1)) / 100 : 0;
  const ampText = n => { const v = ampGain(n); return lang.pct(v < .1 ? v : Math.round(v * 100) / 100); };
  // What a repair amplifier gives by itself, in hull per second: with nothing to multiply it would do nothing.
  const AMP_REPAIR = .2;
  const AMPS = {
    amp_damage: { name: 'Damage Amplifier', what: 'damage', text: 'Multiplies all your damage.' },
    amp_regen: { name: 'Repair Amplifier', what: 'hull regeneration', text: `Repairs ${AMP_REPAIR} hull per second and multiplies all your regeneration.` },
    amp_luck: { name: 'Luck Amplifier', what: 'rare upgrades', text: 'Multiplies the chance of rare, epic and diamond upgrades.' },
    amp_area: { name: 'Area Amplifier', what: 'area', text: 'Multiplies the surface that your attacks cover.' },
    amp_duration: { name: 'Duration Amplifier', what: 'duration', text: 'Multiplies how long your fires, fields, traps and states last.' },
    amp_haste: { name: 'Frequency Amplifier', what: 'fire frequency', text: 'Multiplies how often your weapons fire.' },
    // This one multiplies nothing: it listens (rules/sounder.js).
    amp_echo: { name: 'Echo Sounder', what: 'reach', echo: true, text: 'Marks the secrets that the ship passes near.' },
  };
  // How far it hears, in units of the map: from what is about to be touched to more than a screen away.
  const ECHO = { near: 240, far: 1200 }, echoReach = n => n > 0 ? Math.round((ECHO.near + (ECHO.far - ECHO.near) * (Math.min(n, AMP_TOP) - 1) / (AMP_TOP - 1)) / 10) * 10 : 0;
  // What one gives at a level, as it is written on the cards.
  const ampSay = (id, n) => AMPS[id].echo ? `${echoReach(n)} m` : ampText(n);

  // The weapon of each ship: the one it leaves with at the highest level. It goes up to the twentieth level when the others stop at the
  // tenth, and from the tenth it does something more, which depends on the weapon and on the colour of the ship. The rules are in rules/own.js.
  const OWN_TOP = 20;
  const known = {};
  const ownOf = ship => known[ship] ||= (() => { const { start, evolved } = SHIPS[ship]; return evolved in start ? evolved : Object.keys(start).reduce((a, b) => start[b] > start[a] ? b : a); })();
  const topOf = (ship, id) => ownOf(ship) === id ? OWN_TOP : MAX_LEVEL;
  // `more`: extra damage for each level above the tenth. `force`: how strong the effect is from the tenth to the last, in six steps: about half as much again with each one. `wait`: seconds between two, at the tenth and at the last.
  const OWN_RISE = { more: .11, force: [.6, .95, 1.45, 2.1, 3, 4.2], wait: [1.9, 1.1] };
  // `dmg`: of each hit, at the tenth level.
  const OWN = {
    cannon: { name: 'Broadside', text: 'heavy rounds in a fan', dmg: 34 },
    laser: { name: 'Lances', text: 'extra beams to the sides', dmg: 30 },
    missile: { name: 'Swarm', text: 'a second swarm that seeks and explodes', dmg: 24 },
    field: { name: 'Wave', text: 'a wave that opens from the ship', dmg: 32 },
    arc: { name: 'Storm', text: 'a second lightning that jumps further', dmg: 30 },
    option: { name: 'Salvo', text: 'the wingmen fire rounds that seek', dmg: 22 },
    pearl: { name: 'Volley', text: 'each pearl throws a light that seeks', dmg: 20 },
    mines: { name: 'Minefield', text: 'bombs thrown at the thickest crowds', dmg: 25 },
  };
  const ELEMENTS = {
    cyan: { name: 'Frost', text: 'Slows what it hits.' }, violet: { name: 'Veil', text: 'Silences the guns of what it hits.' }, orange: { name: 'Ember', text: 'Sets what it hits on fire.' },
    gold: { name: 'Solar', text: 'Hits elites and bosses harder.' }, rose: { name: 'Rift', text: 'Stuns what it hits.' }, green: { name: 'Venom', text: 'Poisons what it hits.' },
  };
  // The name goes whole to the languages: not all of them put the colour first.
  const ownName = ship => lang.tr(`${ELEMENTS[SHIPS[ship].tone].name} ${OWN[ownOf(ship)].name}`);
  const ownText = ship => `${OWN[ownOf(ship)].text}. ${ELEMENTS[SHIPS[ship].tone].text}`;

  // The light of what is picked up. No signs and no words: a gleam on the ship of the colour of the thing, and what it has improved lights up on the glass.
  // Drawn in draw/gain-show.js (the ship) and in screens/gleam.js (the glass).
  // Seconds: the gleam on the ship, the dull one of what gave nothing, the spark that goes to the icon, and how long that icon stays lit.
  const GLEAM = { life: .55, dull: .4, wait: .1, fly: .45, lit: .9 };
  // `tone`: one of draw/energy.js. `size`: 1 is the usual one; the credits, that come all the time, are the smallest.
  const GLEAMS = {
    credit: { tone: 'gold', size: .5 }, module: { tone: 'rose', size: 1 }, repair: { tone: 'green', size: 1, to: 'hull' }, overdrive: { tone: 'orange', size: 1.25, to: 'guns' }, pulse: { tone: 'cyan', size: 1, wave: 900 },
    chest: { tone: 'violet', size: 1.2 }, relic: { tone: 'gold', size: 1.3 }, jewel: { tone: 'cyan', size: 1.3 }, log: { tone: 'cyan', size: .9 }, scale: { tone: 'green', size: 1.3 },
  };
  // What there is to light for something that has happened, or null. `to`: what lights up on the glass; `fly`: a spark goes there from the ship. `dull`: it was full already, and it gave nothing.
  // The counters of credits and cores light up by themselves whenever they go up.
  function gleamOf(e, g) {
    if (e.type === 'item') {
      const s = GLEAMS[e.kind] || e.lane && e.kind === 'core' && GLEAMS.repair; if (!s) return null; if (e.idle) return { ...s, to: null, wave: 0, dull: true };
      return e.kind === 'module' && e.gain ? { ...s, to: 'kit:' + e.gain.id, fly: true } : g.classic && e.kind === 'credit' ? { ...s, to: 'place' } : { ...s };
    }
    if (e.type !== 'piece') return null; const tone = e.id in GUNS ? 'cyan' : e.id in MISSILES ? 'red' : 'gold'; if (e.idle) return { tone, size: 1, dull: true };
    if (e.full) return { tone, size: 1, to: g.classic ? 'place' : 'hull' }; return e.id === 'life' || e.id === 'shield' ? { tone, size: 1, to: e.id === 'life' ? 'hull' : 'shield' } : { tone, size: 1, to: 'kit:' + e.id, fly: true };
  }

  // Passages between two walls, 20 × 12: '#' is solid. A ship fits through all of them. They come from the set of stages in art/entornos.
  const PASSAGES = [
    ['    ############    ', '   #####     #####  ', '                 ## ', '                 #  ', '         ##         ', '       #####        ', '      #### #        ', '      ###  # ##     ', '      ########      ', ' ## #############   ', '  #  ######## ####  ', '    ############    '],
    ['    ############    ', '  ################  ', '       ###########  ', '        ######## #  ', '       #########    ', '          #####     ', '           ##       ', '                    ', '                    ', ' ####     ##  ###   ', '  ###### #### ####  ', '    ############    '],
    ['    ############    ', '  ######    #####   ', ' ## ###      #      ', '   #                ', ' # # ###            ', '  ######       ##   ', '    ###       ####  ', '             ###### ', '             ###### ', '     #####   ###### ', '  ################  ', '    ############    '],
    ['    ############    ', '  # ############ #  ', '    #####  ####   # ', '      ###    ###    ', '              #     ', '                    ', '                    ', '            ##      ', '     ##     ##      ', ' #####   ######     ', '  ###### #########  ', '    ############    '],
    ['    ############    ', '  # ### ## ##### #  ', '     #          ### ', '                    ', '                    ', '        ##          ', '      # ####  #     ', '      ##### ##      ', '       #######      ', ' ###  ######        ', '  #  ##########  #  ', '    ############    '],
    ['    ############    ', '   ## # ##########  ', '        ##########  ', '        #######     ', '       ## #####     ', '        ######      ', '        #####       ', '                    ', '                    ', ' ##          ####   ', '  ###  #    ######  ', '    ############    '],
    ['    ############    ', '   ## #  ### #  ##  ', '          #      ## ', '                    ', '                    ', '       #######      ', '         # ##       ', '                    ', '                    ', ' ##      ###      # ', '  ##   #####     #  ', '    ############    '],
    ['    ############    ', '  #########   ###   ', ' ######        #    ', ' ######             ', ' #####              ', '  ####      #####   ', '            ######  ', '             ###### ', '               #####', ' #       ########## ', '  ###  ###########  ', '    ############    '],
    ['    ############    ', '  ### ## #########  ', '          #  ###### ', '             #####  ', '             ###### ', '  ####         #### ', ' ######        #    ', '## ####             ', '#  # ###            ', ' ###########      # ', '  ############  ##  ', '    ############    '],
    ['    ############    ', '  ######## ######   ', '      ###    ###    ', '     ###     ##     ', '    ###             ', '                    ', '                    ', '            ##      ', '     #     ##       ', '    ###    ######   ', '  ######## #######  ', '    ############    '],
    ['    ############    ', '  #########  #####  ', '                 ## ', '                 #  ', '                    ', '      #####         ', '     ######## #     ', '      ########      ', '      #######       ', '  ##  #########     ', '  ############   #  ', '    ############    '],
    ['    ############    ', '  ################  ', '        ##########  ', '        ####### ##  ', '       ########     ', '        #######     ', '         #####      ', '                    ', '                    ', ' ##         ###     ', '  ### ########   #  ', '    ############    '],
    ['    ############    ', '  ###  #### ######  ', '                 ## ', '                  # ', '                    ', '       #######      ', '         #####      ', '           #        ', '                    ', ' ##    ###       ## ', '  #  ####   ######  ', '    ############    '],
    ['    ############    ', '  ####### ########  ', ' ######   #       # ', ' ### ##             ', ' #####              ', '  ####        ####  ', '  ###        ###### ', '             ###### ', '             ###### ', '  ###       ####### ', '  ##   ###########  ', '    ############    '],
    ['    ############    ', '   ##  ## ########  ', '          # ####### ', '             #####  ', '             ###### ', '######      ####### ', '  #####      ####   ', '   #####            ', '  #####             ', ' #######            ', '  ###### #########  ', '    ############    '],
    ['    ############    ', '  ########  #####   ', '     ####    ##     ', '     ####    ###    ', '      ##            ', '                    ', '                    ', '            ###     ', '    ###    ##       ', '  #####    ###      ', '  ################  ', '    ############    '],
  ];

  // The illustration of each region, for the arrival and for the end of a run. Out of the action only: while playing, everything is pixel art.
  // `paint`: one of the author's paintings for veilfarers.com (art/interface/paint-*.webp). The rest use the painted backdrop of the region, in full light.
  const PAINTED = { forge: 'refinery', vault: 'vault', slipstream: 'galaxy' };
  // Seconds that an arrival stays, and how soon it can be skipped.
  const ARRIVAL = { melt: .45, secs: 2.8, wait: .3 };

  exports.ACES = ACES;
  exports.AIMER = AIMER;
  exports.AMPS = AMPS;
  exports.AMP_REPAIR = AMP_REPAIR;
  exports.AMP_TOP = AMP_TOP;
  exports.ARMS_COST = ARMS_COST;
  exports.ARM_TOP = ARM_TOP;
  exports.ARRIVAL = ARRIVAL;
  exports.ARRIVE = ARRIVE;
  exports.AVENUE = AVENUE;
  exports.BAG = BAG;
  exports.BEFORE = BEFORE;
  exports.BELLY = BELLY;
  exports.BENCH = BENCH;
  exports.BENCH_RISE = BENCH_RISE;
  exports.BESTIARY = BESTIARY;
  exports.BLOW = BLOW;
  exports.BOSSES = BOSSES;
  exports.BOSS_HP = BOSS_HP;
  exports.BRAMBLES = BRAMBLES;
  exports.CAPSULE = CAPSULE;
  exports.CELL = CELL;
  exports.CHARGED = CHARGED;
  exports.CITY = CITY;
  exports.CLASSIC = CLASSIC;
  exports.CLAW = CLAW;
  exports.COLUMN = COLUMN;
  exports.COLUMNS = COLUMNS;
  exports.CORES = CORES;
  exports.CURRENT = CURRENT;
  exports.CURRENTS = CURRENTS;
  exports.DARES = DARES;
  exports.DEEP = DEEP;
  exports.DEN = DEN;
  exports.DEVOURER = DEVOURER;
  exports.DOME = DOME;
  exports.DOOR = DOOR;
  exports.DOORS = DOORS;
  exports.DRAG = DRAG;
  exports.DREAD = DREAD;
  exports.DRIFT = DRIFT;
  exports.DUELS = DUELS;
  exports.ELEMENTS = ELEMENTS;
  exports.ENDINGS = ENDINGS;
  exports.EVENTS = EVENTS;
  exports.EVOLUTIONS = EVOLUTIONS;
  exports.EVO_RISE = EVO_RISE;
  exports.FAIR = FAIR;
  exports.FAR = FAR;
  exports.FIGHT = FIGHT;
  exports.FLESH = FLESH;
  exports.FLIERS = FLIERS;
  exports.FOES = FOES;
  exports.FOUND_WORDS = FOUND_WORDS;
  exports.FUSIONS = FUSIONS;
  exports.GEAR = GEAR;
  exports.GLASS = GLASS;
  exports.GLASS_FOES = GLASS_FOES;
  exports.GLASS_MAP = GLASS_MAP;
  exports.GLEAM = GLEAM;
  exports.GROWTH = GROWTH;
  exports.GUARDIAN = GUARDIAN;
  exports.GULLET = GULLET;
  exports.GUNS = GUNS;
  exports.HANG = HANG;
  exports.HANGAR = HANGAR;
  exports.HARVESTER = HARVESTER;
  exports.HEART = HEART;
  exports.HEIRS = HEIRS;
  exports.HELP = HELP;
  exports.HIDDEN = HIDDEN;
  exports.HONEY = HONEY;
  exports.ICICLE = ICICLE;
  exports.ITEMS = ITEMS;
  exports.JAWS = JAWS;
  exports.JET = JET;
  exports.KEEPER = KEEPER;
  exports.LANCER = LANCER;
  exports.LANE = LANE;
  exports.LANE_ARMS = LANE_ARMS;
  exports.LATE = LATE;
  exports.LEAK = LEAK;
  exports.LENGTH = LENGTH;
  exports.LEVIATHAN = LEVIATHAN;
  exports.LEVIATHAN_RIG = LEVIATHAN_RIG;
  exports.LIST = LIST;
  exports.LOGS = LOGS;
  exports.LOOPS = LOOPS;
  exports.LOSS = LOSS;
  exports.LURKERS = LURKERS;
  exports.MACHINES = MACHINES;
  exports.MAGNET = MAGNET;
  exports.MANTIS = MANTIS;
  exports.MASKS = MASKS;
  exports.MAX_LEVEL = MAX_LEVEL;
  exports.MID = MID;
  exports.MIDS = MIDS;
  exports.MIRROR = MIRROR;
  exports.MISSILES = MISSILES;
  exports.MISSIONS = MISSIONS;
  exports.MIX = MIX;
  exports.MODULAR = MODULAR;
  exports.MODULE = MODULE;
  exports.MODULES = MODULES;
  exports.MODULE_SLOTS = MODULE_SLOTS;
  exports.MONUMENT = MONUMENT;
  exports.MOUNT = MOUNT;
  exports.OPENS = OPENS;
  exports.OPTIONS = OPTIONS;
  exports.OWN = OWN;
  exports.OWN_RISE = OWN_RISE;
  exports.OWN_TOP = OWN_TOP;
  exports.PAINTED = PAINTED;
  exports.PASSAGES = PASSAGES;
  exports.PERKS = PERKS;
  exports.PISTON = PISTON;
  exports.PLACES = PLACES;
  exports.PLATED = PLATED;
  exports.POWER = POWER;
  exports.PRESS = PRESS;
  exports.PRIZES = PRIZES;
  exports.QUEEN = QUEEN;
  exports.RAISE = RAISE;
  exports.REGION_TIME = REGION_TIME;
  exports.RELIQUARY = RELIQUARY;
  exports.RICH = RICH;
  exports.RIG = RIG;
  exports.RIGS = RIGS;
  exports.RING = RING;
  exports.RISE = RISE;
  exports.RIVAL = RIVAL;
  exports.ROAM = ROAM;
  exports.ROMAN = ROMAN;
  exports.ROOT = ROOT;
  exports.ROOTS = ROOTS;
  exports.ROWS = ROWS;
  exports.SAW = SAW;
  exports.SCRAPS = SCRAPS;
  exports.SCRIPT = SCRIPT;
  exports.SECRET = SECRET;
  exports.SECRETS = SECRETS;
  exports.SERPENT = SERPENT;
  exports.SHAPES = SHAPES;
  exports.SHIPS = SHIPS;
  exports.SHOT = SHOT;
  exports.SNARE = SNARE;
  exports.SNARES = SNARES;
  exports.SPINES = SPINES;
  exports.STAGE = STAGE;
  exports.STAGES = STAGES;
  exports.STALK = STALK;
  exports.STALK_PIECES = STALK_PIECES;
  exports.STRIDE = STRIDE;
  exports.STRIP = STRIP;
  exports.STRIPS = STRIPS;
  exports.STYLES = STYLES;
  exports.SURGE = SURGE;
  exports.SWEEP = SWEEP;
  exports.TEETH = TEETH;
  exports.THEMES = THEMES;
  exports.THREAT = THREAT;
  exports.THROAT = THROAT;
  exports.TIERS = TIERS;
  exports.TOKENS = TOKENS;
  exports.TONGUE = TONGUE;
  exports.TOOTH = TOOTH;
  exports.TOP_RANK = TOP_RANK;
  exports.TRAIN = TRAIN;
  exports.TRAPPED = TRAPPED;
  exports.TWIN = TWIN;
  exports.UNVEIL = UNVEIL;
  exports.WALL = WALL;
  exports.WAY = WAY;
  exports.WEAK = WEAK;
  exports.WEAPONS = WEAPONS;
  exports.WEAPON_SLOTS = WEAPON_SLOTS;
  exports.WRECK = WRECK;
  exports.WRECK_WORDS = WRECK_WORDS;
  exports.ZENITH = ZENITH;
  exports.ampGain = ampGain;
  exports.ampSay = ampSay;
  exports.bossAt = bossAt;
  exports.crowdAt = crowdAt;
  exports.drawnBy = drawnBy;
  exports.echoReach = echoReach;
  exports.fifth = fifth;
  exports.gleamOf = gleamOf;
  exports.gradeAt = gradeAt;
  exports.gradeOf = gradeOf;
  exports.midsOf = midsOf;
  exports.ownName = ownName;
  exports.ownOf = ownOf;
  exports.ownText = ownText;
  exports.paceOf = paceOf;
  exports.perkCost = perkCost;
  exports.perkGrade = perkGrade;
  exports.retune = retune;
  exports.same = same;
  exports.stepOf = stepOf;
  exports.tierOf = tierOf;
  exports.topOf = topOf;

}));
