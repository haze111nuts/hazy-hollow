// ===========================================================
// Splatoon OC data — COMMON (shared by every language)
//
// This list is the master roster: a character must be here to
// show up on the page, and the order here is the order of the
// "All" view.
//
//   color   the character's theme color
//   type    optional — "collab" (a friend's character) or
//           "npc" (canon character). Leave it out for your own OCs.
//
// The key ("Blade") is the character id. It is the same in every
// file: data/oc-splatoon-zhtw.js, data/oc-splatoon-en.js, group
// member lists, relationships, and image file names.
// ===========================================================

const SPLAT_CHARA_COMMON_DATA = {
    "Blade"              : { color: "#79db37" },
    "Axel"               : { color: "#ec8f24" },
    "Yoni"               : { color: "#dae723" },
    "Xiu"                : { color: "#0ab6eb" },
    "Edd"                : { color: "#ad3b3b" },
    "Wade"               : { color: "#6135b3" },
    "Hannah"             : { color: "#3e42fc" },
    "Lance"              : { color: "#8622c9" },
    "Minerva"            : { color: "#ad3b3b" },
    "Roy"                : { color: "#56a6a8" },
    "Amy"                : { color: "#5db685" },
    "Elise"              : { color: "#09a344" },
    "Viper"              : { color: "#d44ec9" },
    "Tighe"              : { color: "#10be53" },
    "Candice"            : { color: "#9d73b6" },
    "Maxwell"            : { color: "#96233f" },
    "Dr. Lapis"          : { color: "#0626b4" },
    "Betty"              : { color: "#f0d043" },
    "Ollie"              : { color: "#d384c2" },
    "Angelica"           : { color: "#6ec579" },
    "Lucian"             : { color: "#aab41f" },
    "RJ"                 : { color: "#56a6a8" },
    "Damian"             : { color: "#ad3b3b" },
    "Susie"              : { color: "#cacf78" },
    "Scott"              : { color: "#9b9c60" },
    "Zoelle"             : { color: "#303053" },
    "Zarah"              : { color: "#595f1d" },
    "Paul"               : { color: "#1b2e23" },
    "Leon"               : { color: "#aab41f" },
    "Alan"               : { color: "#4ea8a1" },
    "Dorothy"            : { color: "#7e342f" },
    "Ada"                : { color: "#724361" },
    "Father Chelon"      : { color: "#887e23" },
    "Noir"               : { color: "#a8a8a8", type: "collab" },
    "Moyer"              : { color: "#79c2d4", type: "collab" },
    "Mei"                : { color: "#67528a", type: "collab" },
    "Freya"              : { color: "#c75564", type: "collab" },
    "Callie"             : { color: "#e944cd", type: "npc" },
    "Marie"              : { color: "#9ddd4a", type: "npc" },
    "Cuttlefish"         : { color: "#b8a378", type: "npc" },
    "Octavio"            : { color: "#c23b9a", type: "npc" },
    "Marina"             : { color: "#29ca87", type: "npc" },
    "Pearl"              : { color: "#e0599a", type: "npc" }
};


// ===========================================================
// GROUPS
//
// Group names: groupName_en (English) / groupName_ch (Chinese).
// A group heading opens a lore page when the group has
// lore: "<lore id>", or when its groupName_en matches a lore id.
//
// GROUP MEMBER LIST (shown in the group's lore modal) — all optional:
//   large_group: true     heading says 包含成員 / Members include
//                (leave it out for 成員 / Members)
//   roles: { "Hannah": "captain", "Amy": "manager" }
//                Role keys come from data/lang.js ("role.captain"…).
//                Two roles: ["leader", "funder"] → Leader & Funder.
//                A key that isn't in lang.js is shown as written.
//   defaultRole: "staff"   role for everyone not listed in roles
//                (leave it out for 成員 / Member)
//   hideInGrid: true      not shown as a section on the grid page — the
//                group only exists to list members on its lore page
//                (e.g. canon idol groups)
// TEAM BOARD (the group's section on the grid page) — optional:
//   art: "img/…/x.png"   the team photo. Without it, the photo is
//                img/splatoon/team/<groupName_en>.png (lowercase,
//                spaces → "-", e.g. team/royal-flush.png); a striped
//                placeholder shows until that file exists.
//                A 3:4 portrait fits the frame best.
//   cardStyle: "tag"     the team's cards use the Dark tag style instead
//                of the Polaroid (see oc-splatoon.css)
//   color: "#7c9473"     tints the board and the photo placeholder.
//                Muted colors work best (the board uses a light mix
//                of it). Without it the board is neutral grey.
// Blank names ("") are reserved slots for characters not designed yet.
// ===========================================================

const SPLAT_GROUP = {
        "BBB" : {
            groupName_en: "BBB",
            groupName_ch: "按鈕少年隊",
            color: "#7c9473",
            members: [
                "Blade","Axel","Yoni","Xiu","Edd"
            ],
            roles: { "Blade": "captain" }
        },
        "RF" : { 
            groupName_en: "Royal Flush",
            groupName_ch: "皇家同花順",
            color: "#6c6fa8",
            members: [
                "Hannah","Lance","Minerva","Roy","Amy"
            ],
            roles: { "Hannah": "captain", "Amy": "manager" }
        },
        "New Squidbeak Splatoon" : { 
            groupName_en: "New Squidbeak Splatoon",
            groupName_ch: "新噴嘴小隊",
            color: "#9c8a5e",
            members: [
                "Cuttlefish","Callie","Marie","Blade","Axel","Edd","Wade","Elise","Susie"
            ]
        },        
        "Squid Sisters" : { 
            groupName_en: "Squid Sisters",
            groupName_ch: "潮色姊妹",
            members: [
                "Callie","Marie"
            ],
            hideInGrid: true
        },
        "OCTA" : { 
            groupName_en: "OCTA",
            groupName_ch: "OCTA",
            color: "#a4643c",
            members: [
                "Dorothy","Moyer","","","Ada","Mei","Blade","Minerva","Edd","Freya","Pearl"
            ],
            large_group: true,
            roles: { "Dorothy": ["founder"], "Minerva": ["volunteer"], "Edd": ["volunteer"], "Blade": ["volunteer"], "Freya": ["volunteer"], "Pearl": ["benefactor"] }
        },
        "Vector 8 Research Institute" : { 
            groupName_en: "Vector 8 Research Institute",
            groupName_ch: "V8科研中心",
            color: "#3f6659",
            members: [
                "Viper","Tighe","Candice","Maxwell","Dr. Lapis","Betty","Ollie","Marina","Zoelle","Mei"
            ],
            large_group: true,
            defaultRole: "researcher",
            roles: { "Zoelle": ["intern"], "Mei": ["intern"], "Marina":["stakeholder"] }   
        },
        "Seagrove Scouts" : { 
            groupName_en: "Seagrove Scouts",
            groupName_ch: "海林童子軍團",
            color: "#588157",
            members: [
                "Susie","Zoelle",""
            ]
        },
        "Brine Springs Hotel & Casino" : {
            groupName_en: "Brine Springs Hotel & Casino",
            groupName_ch: "鹽水泉賭場酒店",
            color: "#8a7156",
            members: [
                "Father Chelon", "Leon", "Alan", ""
            ],
            large_group: true,
            defaultRole: "staff",
            roles: { "Father Chelon": "boss" }            
        },        
        "The Acolytes" : { 
            groupName_en: "The Acolytes",
            groupName_ch: "親信使者",
            color: "#6c584c",
            cardStyle: "tag",
            members: [
                "Angelica", "RJ", "Lucian", "Damian"
            ]            
        },
        "Splatter Club" : { 
            groupName_en: "Splatter Club",
            groupName_ch: "飛濺俱樂部",
            color: "#b08968",
            cardStyle: "tag",
            members: [
                "", "Zarah", "Hannah", ""
            ]            
        },
        "EX-Octarians" : { 
            groupName_en: "Ex-Octarians",
            groupName_ch: "前章魚軍團成員",
            color: "#7a5a78",
            members: [
                "Octavio","Marina","Viper","Minerva","Edd","Tighe","Candice","Maxwell","Dr. Lapis","Betty","Ollie","Dorothy","Ada","Lucian","Freya"
            ]
        }
        //,
        // "IKPD" : { 
        //     groupName: "Inkopolis Police Department",
        //     groupName_ch: "IKPD",
        //     members: [
        //         "Lance","Minerva", ""
        //     ]
        // },        
        // "Shopping District" : { 
        //     groupName: "Shopping District",
        //     groupName_ch: "商店街打工仔",
        //     members: [
        //         "Paul","Yoni","Roy","Amy","Leon","Zarah","Scott"
        //     ]
        // }
    };

// ===========================================================
// LORE (shared by every language)
//
// Master list of lore pages: the id (key) is used for [[links]]
// and must match the keys in SPLAT_LORE_DATA_ZHTW / _EN.
//   color   the lore page's theme color
//
// ORDER: keep entries grouped by type, in this order —
//   1. Team  2. Organization  3. Idol Group  4. Creature
//   5. Location  6. Notes
// Use the same order in oc-splatoon-zhtw.js, oc-splatoon-en.js
// and oc-splatoon-common.js. A new entry goes at the end of its
// type's group.
// ===========================================================

const SPLAT_LORE_COMMON_DATA = {
    "BBB"                             : { color: "#79db37" },
    "Royal Flush"                     : { color: "#2528eb" },
    "New Squidbeak Splatoon"          : { color: "#ad9f22" },
    "OCTA"                            : { color: "#633030" },
    "Octarian Army"                   : { color: "#8a4478" },
    "Vector 8 Research Institute"     : { color: "#78998e" },
    "Kamabo Co."                      : { color: "#2aa69b" },
    "Squid Sisters"                   : { color: "#e8459f" },
    "Off the Hook"                    : { color: "#c9d21f" },
    "Wade's Smallfry"                 : { color: "#40693a" },
    "Inkopolis"                       : { color: "#2e4cf1" },
    "Inkadia"                         : { color: "#f59518" },
    "Inkopolis Plaza"                 : { color: "#58b818" },
    "Inkopolis Square"                : { color: "#d431b1" },
    "Inkopolis Tower"                 : { color: "#a4c726" },
    "Bar‘N’Arcades"                   : { color: "#a3903c" },
    "Splatsville"                     : { color: "#d3e01f" },
    "Octo Valley"                     : { color: "#6b4fa0" },
    "Octo Canyon"                     : { color: "#c2552d" },
    "Mount Nantai"                    : { color: "#6f8a52" },
    "Deepsea Metro"                   : { color: "#226464" },    
    "Splat Battle"                    : { color: "#00b4cc" },
    "Humanoid Cephalopod"             : { color: "#a4e2d3" },
    "Octarians"                       : { color: "#c23b6e" },    
    "Elite Octoling Soldier"          : { color: "#7e2b4b" },
    "Deepsea Metro Testing Procedure" : { color: "#18b989" },
    "Project Lapis Lazuli"            : { color: "#180f91" },
    "Memverse Project"                : { color: "#7b4fc9" },
    "Hadalism"                        : { color: "#262633" }
    
};
