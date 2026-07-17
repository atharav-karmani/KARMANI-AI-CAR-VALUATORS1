/**
 * KARMANI AI CAR VALUATORS - Premium Navigation Bar, Hero Section & Dependent Form Interactivity
 * Built with Vanilla JavaScript
 */

// 1. Comprehensive Indian Automobile Database (1995 - Present)
// Houses 46 brands, current/discontinued models, variants, and base pricing indicators (in Lakhs)
const carDatabase = {
    maruti: {
        label: "Maruti Suzuki",
        models: {
            swift: { label: "Swift", variants: ["LXi", "VXi", "ZXi", "ZXi+", "VXi AMT", "ZXi AMT", "ZXi+ AMT"], base: 7.2 },
            baleno: { label: "Baleno", variants: ["Sigma", "Delta", "Zeta", "Alpha", "Delta AMT", "Zeta AMT", "Alpha AMT"], base: 7.8 },
            brezza: { label: "Brezza", variants: ["LXi", "VXi", "ZXi", "ZXi+", "VXi AT", "ZXi AT", "ZXi+ AT"], base: 10.5 },
            alto: { label: "Alto K10", variants: ["Std", "LXi", "VXi", "VXi+", "LXi CNG", "VXi+ AMT"], base: 4.5 },
            dzire: { label: "Dzire", variants: ["LXi", "VXi", "ZXi", "ZXi+", "VXi AGS", "ZXi AGS", "ZXi+ AGS"], base: 8.2 },
            wagonr: { label: "Wagon R", variants: ["LXi", "VXi", "ZXi", "VXi AGS", "ZXi AGS", "LXi CNG", "VXi CNG"], base: 6.2 },
            celerio: { label: "Celerio", variants: ["LXi", "VXi", "ZXi", "ZXi+", "VXi AMT", "ZXi AMT", "VXi CNG"], base: 6.0 },
            ertiga: { label: "Ertiga", variants: ["LXi", "VXi", "ZXi", "ZXi+", "VXi AT", "ZXi AT", "VXi CNG", "ZXi CNG"], base: 11.2 },
            grand_vitara: { label: "Grand Vitara", variants: ["Sigma", "Delta", "Zeta", "Alpha", "Zeta+ Hybrid", "Alpha+ Hybrid"], base: 15.5 },
            ignis: { label: "Ignis", variants: ["Sigma", "Delta", "Zeta", "Alpha", "Delta AMT", "Zeta AMT", "Alpha AMT"], base: 6.8 },
            fronx: { label: "Fronx", variants: ["Sigma", "Delta", "Delta+", "Zeta", "Alpha", "Delta AMT", "Zeta AT", "Alpha AT"], base: 9.5 },
            jimny: { label: "Jimny", variants: ["Zeta MT", "Alpha MT", "Zeta AT", "Alpha AT"], base: 14.8 },
            invicto: { label: "Invicto", variants: ["Zeta+ 7Str", "Alpha+ 7Str", "Zeta+ 8Str"], base: 26.5 },
            ritz: { label: "Ritz (Discontinued)", variants: ["LXi", "VXi", "ZXi", "LDi", "VDi", "ZDi"], base: 4.8 },
            sx4: { label: "SX4 (Discontinued)", variants: ["VXi", "ZXi", "VDi", "ZDi", "ZXi AT", "Celebration"], base: 6.5 },
            zen: { label: "Zen (Discontinued)", variants: ["LX", "LXi", "VXi", "D", "Carbon", "Steel"], base: 3.2 },
            omni: { label: "Omni (Discontinued)", variants: ["5-Str", "8-Str", "Cargo", "E CNG"], base: 2.8 },
            800: { label: "800 (Discontinued)", variants: ["Std", "AC", "Uniq", "Duo"], base: 1.8 },
            gypsy: { label: "Gypsy (Discontinued)", variants: ["King Soft Top", "King Hard Top", "Std"], base: 5.5 }
        }
    },
    hyundai: {
        label: "Hyundai",
        models: {
            i10: { label: "Grand i10 Nios", variants: ["Era", "Magna", "Sportz", "Asta", "Magna AMT", "Sportz AMT", "Sportz CNG"], base: 6.5 },
            i20: { label: "i20", variants: ["Era", "Magna", "Sportz", "Asta", "Asta(O)", "Sportz IVT", "Asta(O) IVT", "N Line N6", "N Line N8"], base: 8.8 },
            creta: { label: "Creta", variants: ["E", "EX", "S", "S(O)", "SX", "SX Tech", "SX(O)", "SX(O) IVT", "SX(O) AT Diesel"], base: 15.5 },
            verna: { label: "Verna", variants: ["EX", "S", "SX", "SX IVT", "SX(O)", "SX(O) IVT", "SX Turbo DCT", "SX(O) Turbo DCT"], base: 13.5 },
            venue: { label: "Venue", variants: ["E", "S", "S+", "S(O)", "SX", "SX(O)", "S(O) Turbo DCT", "SX(O) Turbo DCT"], base: 10.2 },
            exter: { label: "Exter", variants: ["EX", "S", "SX", "SX(O)", "SX(O) Connect", "S AMT", "SX AMT", "S CNG", "SX CNG"], base: 7.5 },
            aura: { label: "Aura", variants: ["E", "S", "SX", "SX+", "S CNG", "SX CNG"], base: 7.8 },
            alcazar: { label: "Alcazar", variants: ["Prestige", "Platinum", "Signature", "Platinum AT", "Signature AT"], base: 18.5 },
            tucson: { label: "Tucson", variants: ["Platinum AT", "Signature AT", "Platinum Diesel AT", "Signature Diesel AT 4WD"], base: 31.0 },
            santro: { label: "Santro (Discontinued)", variants: ["Era", "Magna", "Sportz", "Asta", "Magna AMT", "Sportz AMT", "Sportz CNG"], base: 4.5 },
            eon: { label: "Eon (Discontinued)", variants: ["D-Lite", "Era+", "Magna+", "Sportz"], base: 3.5 },
            accent: { label: "Accent (Discontinued)", variants: ["GLE", "Executive", "Viva", "CRDi"], base: 5.5 },
            getz: { label: "Getz (Discontinued)", variants: ["GLE", "GVS", "GLS", "CRDi"], base: 4.8 }
        }
    },
    tata: {
        label: "Tata Motors",
        models: {
            nexon: { label: "Nexon", variants: ["Smart", "Pure", "Creative", "Fearless", "Creative AMT", "Fearless+ DCT", "Creative Diesel AMT", "Fearless EV"], base: 11.5 },
            tiago: { label: "Tiago", variants: ["XE", "XM", "XT", "XZ+", "XT AMT", "XZ+ AMT", "XT iCNG", "XZ+ iCNG", "XT EV", "XZ+ EV"], base: 6.2 },
            tigor: { label: "Tigor", variants: ["XE", "XM", "XZ", "XZ+", "XZA+ AMT", "XM iCNG", "XZ+ iCNG", "XZ+ EV"], base: 7.2 },
            altroz: { label: "Altroz", variants: ["XE", "XM", "XT", "XZ", "XZ+", "XM+ DCA", "XZ+ DCA", "XZ+ Diesel"], base: 8.5 },
            punch: { label: "Punch", variants: ["Pure", "Adventure", "Accomplished", "Creative", "Adventure AMT", "Accomplished AMT", "Adventure CNG", "Punch EV"], base: 7.8 },
            harrier: { label: "Harrier", variants: ["Smart", "Pure", "Adventure", "Fearless", "Adventure AT", "Fearless+ AT"], base: 19.5 },
            safari: { label: "Safari", variants: ["Smart", "Pure", "Adventure", "Fearless", "Adventure AT", "Fearless+ AT"], base: 22.0 },
            indica: { label: "Indica (Discontinued)", variants: ["DLE V2", "DLS V2", "DLG V2", "DLX V2", "LXi", "Xeta"], base: 3.4 },
            indigo: { label: "Indigo (Discontinued)", variants: ["GLE", "GLS", "LX", "LS CS", "LX eCS", "Manza"], base: 4.8 },
            nano: { label: "Nano (Discontinued)", variants: ["Std", "Cx", "Lx", "Twist XT", "GenX XE", "GenX XMA"], base: 2.2 }
        }
    },
    mahindra: {
        label: "Mahindra",
        models: {
            thar: { label: "Thar", variants: ["AX(O) RWD", "LX RWD", "AX(O) 4WD", "LX 4WD", "LX Petrol AT", "LX Diesel AT", "Roxx MX3", "Roxx AX7L"], base: 15.5 },
            scorpio_n: { label: "Scorpio N", variants: ["Z2", "Z4", "Z6", "Z8", "Z8L", "Z4 AT", "Z8 AT", "Z8L AT 4WD"], base: 18.0 },
            scorpio_classic: { label: "Scorpio Classic", variants: ["S", "S5", "S11"], base: 14.5 },
            bolero: { label: "Bolero", variants: ["B4", "B6", "B6(O)"], base: 10.2 },
            bolero_neo: { label: "Bolero Neo", variants: ["N4", "N8", "N10", "N10(O)"], base: 10.8 },
            xuv3xo: { label: "XUV 3XO", variants: ["MX1", "MX2 Pro", "MX3", "AX5", "AX7", "AX5 AT", "AX7L AT"], base: 9.2 },
            xuv700: { label: "XUV700", variants: ["MX 5Str", "AX3 5Str", "AX5 7Str", "AX7 7Str", "AX5 AT", "AX7 AT", "AX7L AT AWD"], base: 21.0 },
            xuv500: { label: "XUV500 (Discontinued)", variants: ["W4", "W6", "W8", "W10", "W11", "W6 AT", "W11 AT AWD"], base: 15.8 },
            xylo: { label: "Xylo (Discontinued)", variants: ["D2", "D4", "E4", "E8", "H4", "H8"], base: 8.8 },
            logan: { label: "Logan (Discontinued)", variants: ["1.4 GLE", "1.6 GLS", "1.5 DLE", "1.5 DLD"], base: 4.5 }
        }
    },
    honda: {
        label: "Honda",
        models: {
            city: { label: "City", variants: ["SV", "V", "VX", "ZX", "V CVT", "ZX CVT", "ZX e:HEV Hybrid"], base: 14.0 },
            amaze: { label: "Amaze", variants: ["E", "S", "VX", "S CVT", "VX CVT"], base: 8.5 },
            elevate: { label: "Elevate", variants: ["SV", "V", "VX", "ZX", "V CVT", "ZX CVT"], base: 13.8 },
            jazz: { label: "Jazz (Discontinued)", variants: ["SV", "V", "VX", "V CVT", "VX CVT"], base: 8.8 },
            brio: { label: "Brio (Discontinued)", variants: ["EMT", "SMT", "EXMT", "VMT", "VXAT"], base: 5.2 },
            civic: { label: "Civic (Discontinued)", variants: ["1.8 VMT", "1.8 SMT", "1.8 VAT", "2.0 ZX CVT", "1.6 VXD Diesel"], base: 18.5 },
            accord: { label: "Accord (Discontinued)", variants: ["2.4 MT", "2.4 AT", "3.0 V6 AT", "2.0 Hybrid LXi"], base: 26.0 }
        }
    },
    toyota: {
        label: "Toyota",
        models: {
            innova: { label: "Innova Crysta / Hycross", variants: ["GX 7Str", "VX 7Str", "ZX 7Str Diesel", "Hycross GX", "Hycross VX Hybrid", "Hycross ZX Hybrid"], base: 25.0 },
            fortuner: { label: "Fortuner", variants: ["4x2 MT", "4x2 AT", "4x4 MT", "4x4 AT", "Legender 4x2 AT", "Legender 4x4 AT", "GR Sport AT"], base: 40.0 },
            glanza: { label: "Glanza", variants: ["E", "S", "G", "V", "S AMT", "V AMT", "S CNG", "G CNG"], base: 8.2 },
            hyryder: { label: "Urban Cruiser Hyryder", variants: ["S", "G", "V", "S Hybrid", "G Hybrid", "V Hybrid", "S CNG"], base: 16.0 },
            camry: { label: "Camry", variants: ["2.5 Hybrid AT"], base: 45.0 },
            qualis: { label: "Qualis (Discontinued)", variants: ["FS", "GS", "GST", "G4", "G8"], base: 4.5 },
            etios: { label: "Etios (Discontinued)", variants: ["G", "GD", "V", "VD", "VX", "VXD"], base: 7.2 },
            corolla: { label: "Corolla Altis (Discontinued)", variants: ["1.8 G", "1.8 GL", "1.8 VL AT", "1.4 D-4D G", "1.4 D-4D GL"], base: 15.5 }
        }
    },
    kia: {
        label: "Kia",
        models: {
            seltos: { label: "Seltos", variants: ["HTE", "HTK", "HTK+", "HTX", "HTX+", "GTX+", "X-Line", "HTX IVT", "GTX+ DCT"], base: 16.5 },
            sonet: { label: "Sonet", variants: ["HTE", "HTK", "HTK+", "HTX", "HTX+", "GTX+", "HTX DCT", "GTX+ Diesel AT"], base: 11.2 },
            carens: { label: "Carens", variants: ["Premium", "Prestige", "Luxury", "Luxury Plus", "Prestige iMT", "Luxury Plus DCT"], base: 13.5 },
            carnival: { label: "Carnival", variants: ["Premium 7Str", "Prestige 7Str", "Limousine 7Str", "Limousine Plus 7Str"], base: 36.0 }
        }
    },
    mg: {
        label: "MG Motor",
        models: {
            hector: { label: "Hector", variants: ["Style", "Shine", "Smart", "Sharp", "Savvy", "Smart CVT", "Savvy CVT", "Sharp Diesel"], base: 18.5 },
            astor: { label: "Astor", variants: ["Style", "Super", "Smart", "Sharp", "Savvy", "Smart CVT", "Savvy AT Turbo"], base: 13.2 },
            zs_ev: { label: "ZS EV", variants: ["Executive", "Excite", "Exclusive", "Exclusive Plus", "Essence"], base: 24.5 },
            comet: { label: "Comet EV", variants: ["Pace", "Play", "Plush"], base: 8.2 },
            gloster: { label: "Gloster", variants: ["Sharp 7Str", "Savvy 7Str", "Savvy 6Str 4WD"], base: 39.0 }
        }
    },
    volkswagen: {
        label: "Volkswagen",
        models: {
            virtus: { label: "Virtus", variants: ["Comfortline", "Highline", "Topline", "GT DSG", "GT Plus DSG"], base: 14.5 },
            taigun: { label: "Taigun", variants: ["Comfortline", "Highline", "Topline", "GT DSG", "GT Plus DSG"], base: 14.8 },
            tiguan: { label: "Tiguan", variants: ["2.0 TSI Elegance DSG"], base: 35.0 },
            polo: { label: "Polo (Discontinued)", variants: ["Trendline", "Comfortline", "Highline", "GT TSI", "GT TDI", "1.0 MPI Comfortline"], base: 8.2 },
            vento: { label: "Vento (Discontinued)", variants: ["Trendline", "Comfortline", "Highline", "Highline Plus TSI DSG"], base: 11.5 },
            ameo: { label: "Ameo (Discontinued)", variants: ["Trendline", "Comfortline", "Highline", "Comfortline Diesel DSG"], base: 7.2 }
        }
    },
    skoda: {
        label: "Skoda",
        models: {
            slavia: { label: "Slavia", variants: ["Active", "Ambition", "Style", "Ambition AT", "Style DSG", "Elegance Edition"], base: 13.8 },
            kushaq: { label: "Kushaq", variants: ["Active", "Ambition", "Style", "Monte Carlo 1.0 AT", "Monte Carlo 1.5 DSG"], base: 14.2 },
            kodiaq: { label: "Kodiaq", variants: ["Style", "Sportline", "L&K DSG"], base: 39.5 },
            rapid: { label: "Rapid (Discontinued)", variants: ["Active", "Ambition", "Style", "Monte Carlo AT", "Rider Plus"], base: 10.5 },
            octavia: { label: "Octavia (Discontinued)", variants: ["Ambition", "Style", "L&K DSG", "vRS 230", "vRS 245"], base: 24.0 },
            laura: { label: "Laura (Discontinued)", variants: ["Ambiente MT", "Elegance MT", "L&K DSG"], base: 14.5 },
            fabia: { label: "Fabia (Discontinued)", variants: ["Active", "Classic", "Ambiente", "Elegance"], base: 6.2 }
        }
    },
    renault: {
        label: "Renault",
        models: {
            kwid: { label: "Kwid", variants: ["RXE", "RXL", "RXT", "Climber", "RXT AMT", "Climber AMT"], base: 5.0 },
            triber: { label: "Triber", variants: ["RXE", "RXL", "RXT", "RXZ", "RXT AMT", "RXZ AMT"], base: 7.5 },
            kiger: { label: "Kiger", variants: ["RXE", "RXL", "RXT", "RXZ", "RXT Easy-R AMT", "RXZ X-Tronic CVT"], base: 8.2 },
            duster: { label: "Duster (Discontinued)", variants: ["RxE", "RxL", "RxZ", "RxZ AWD", "1.3 Turbo RxZ CVT"], base: 12.5 },
            pulse: { label: "Pulse (Discontinued)", variants: ["RxL", "RxZ", "RxL Diesel"], base: 6.5 }
        }
    },
    nissan: {
        label: "Nissan",
        models: {
            magnite: { label: "Magnite", variants: ["XE", "XL", "XV", "XV Premium", "XV Turbo CVT", "Geza Edition"], base: 8.0 },
            sunny: { label: "Sunny (Discontinued)", variants: ["XE", "XL", "XV", "XV CVT", "XV Diesel"], base: 9.2 },
            terrano: { label: "Terrano (Discontinued)", variants: ["XE", "XL", "XV Diesel", "XV Premium AMT"], base: 11.8 },
            micra: { label: "Micra (Discontinued)", variants: ["XE", "XL", "XV CVT", "Active XL", "Active XV"], base: 6.0 }
        }
    },
    jeep: {
        label: "Jeep",
        models: {
            compass: { label: "Compass", variants: ["Sport", "Longitude", "Limited", "Model S", "Limited AT", "Model S AT 4WD"], base: 24.0 },
            meridian: { label: "Meridian", variants: ["Limited", "Limited (O)", "Limited Plus AT", "Overland AT 4WD"], base: 33.5 },
            wrangler: { label: "Wrangler", variants: ["Unlimited", "Rubicon"], base: 67.0 }
        }
    },
    citroen: {
        label: "Citroen",
        models: {
            c3: { label: "C3", variants: ["Live", "Feel", "Shine", "Feel Turbo", "Shine Turbo"], base: 7.0 },
            c3_aircross: { label: "C3 Aircross", variants: ["You", "Plus", "Max", "Plus AT", "Max AT"], base: 12.0 },
            c5_aircross: { label: "C5 Aircross", variants: ["Shine Feel", "Shine Dual Tone AT"], base: 37.5 },
            ec3: { label: "eC3 EV", variants: ["Live", "Feel", "Shine"], base: 12.8 }
        }
    },
    forcemotors: {
        label: "Force Motors",
        models: {
            gurkha: { label: "Gurkha", variants: ["3-Door 4x4", "5-Door 4x4"], base: 16.8 },
            trax: { label: "Trax Cruiser", variants: ["9-Str", "12-Str"], base: 13.8 }
        }
    },
    isuzu: {
        label: "Isuzu",
        models: {
            vcross: { label: "D-Max V-Cross", variants: ["Hi-Lander", "Z MT", "Z AT 4WD", "Z-Prestige 4x4 AT"], base: 23.5 },
            mux: { label: "MU-X", variants: ["4x2 AT", "4x4 AT"], base: 36.0 }
        }
    },
    byd: {
        label: "BYD",
        models: {
            atto3: { label: "Atto 3 EV", variants: ["Standard Active", "Premium Superior"], base: 34.5 },
            e6: { label: "E6 EV", variants: ["GL MPV", "Premium MPV"], base: 29.5 },
            seal: { label: "Seal EV", variants: ["Dynamic", "Premium", "Performance AWD"], base: 45.0 }
        }
    },
    bmw: {
        label: "BMW",
        models: {
            "3_series": { label: "3 Series", variants: ["330i M Sport", "320d Luxury Line", "330Li M Sport Gran Limousine", "M340i xDrive"], base: 52.0 },
            "5_series": { label: "5 Series", variants: ["530i M Sport", "520d Luxury Line", "530d M Sport"], base: 66.0 },
            "7_series": { label: "7 Series", variants: ["740i M Sport", "740d Design Pure Excellence", "i7 xDrive60 EV"], base: 145.0 },
            x1: { label: "X1", variants: ["sDrive18i X-Line", "sDrive18d M Sport"], base: 45.5 },
            x5: { label: "X5", variants: ["xDrive40i M Sport", "xDrive30d xLine"], base: 82.0 }
        }
    },
    mercedes: {
        label: "Mercedes-Benz",
        models: {
            c_class: { label: "C-Class", variants: ["C200 Avantgarde", "C220d Avantgarde", "C300d AMG Line"], base: 56.0 },
            e_class: { label: "E-Class", variants: ["E200 Expression", "E220d Exclusive", "E350d Elite"], base: 72.0 },
            s_class: { label: "S-Class", variants: ["S350d Grand Edition", "S450 4MATIC Exclusive", "Maybach S580"], base: 160.0 },
            glc: { label: "GLC", variants: ["GLC 200 Progressive", "GLC 220d Progressive"], base: 65.5 },
            gle: { label: "GLE", variants: ["GLE 300d 4MATIC", "GLE 450d LHi", "GLE 450 LHi"], base: 88.0 }
        }
    },
    audi: {
        label: "Audi",
        models: {
            a4: { label: "A4", variants: ["Premium", "Premium Plus", "Technology"], base: 46.0 },
            a6: { label: "A6", variants: ["Premium Plus 45 TFSI", "Technology 45 TFSI"], base: 62.5 },
            q3: { label: "Q3", variants: ["Premium Plus", "Technology", "Sportback Technology"], base: 44.5 },
            q5: { label: "Q5", variants: ["Premium Plus", "Technology"], base: 61.5 },
            q7: { label: "Q7", variants: ["Premium Plus", "Technology"], base: 84.0 }
        }
    },
    volvo: {
        label: "Volvo",
        models: {
            xc40: { label: "XC40 / C40", variants: ["B4 Ultimate", "Recharge Electric", "C40 Recharge Electric"], base: 48.0 },
            xc60: { label: "XC60", variants: ["B5 Ultimate Mild-Hybrid"], base: 68.5 },
            xc90: { label: "XC90", variants: ["B6 Ultimate Mild-Hybrid"], base: 99.0 }
        }
    },
    jaguar: {
        label: "Jaguar",
        models: {
            xe: { label: "XE (Discontinued)", variants: ["S", "SE", "Landmark Edition"], base: 45.0 },
            xf: { label: "XF", variants: ["2.0 Prestige", "2.0 Portfolio", "R-Dynamic S"], base: 71.0 },
            f_pace: { label: "F-Pace", variants: ["2.0 Prestige", "R-Dynamic S", "SVR 5.0 V8"], base: 74.0 }
        }
    },
    landrover: {
        label: "Land Rover",
        models: {
            defender: { label: "Defender", variants: ["90 HSE", "110 SE", "110 HSE", "110 X-Dynamic", "130 HSE"], base: 98.0 },
            discovery: { label: "Discovery / Discovery Sport", variants: ["Sport SE", "Sport HSE", "3.0 Diesel HSE", "3.0 Petrol Metropolitan"], base: 72.0 },
            evoque: { label: "Range Rover Evoque", variants: ["SE", "HSE", "R-Dynamic SE"], base: 68.0 },
            velar: { label: "Range Rover Velar", variants: ["S", "HSE", "Dynamic HSE"], base: 88.0 },
            range_rover: { label: "Range Rover", variants: ["SWB Autobiography", "LWB Autobiography", "LWB SV", "Sport Dynamic HSE"], base: 180.0 }
        }
    },
    mini: {
        label: "Mini",
        models: {
            cooper: { label: "Cooper S", variants: ["3-Door Cooper S", "5-Door Cooper S", "Convertible Cooper S", "SE Electric"], base: 42.0 },
            countryman: { label: "Countryman", variants: ["Cooper S JCW Inspired", "Shadow Edition"], base: 48.5 }
        }
    },
    lexus: {
        label: "Lexus",
        models: {
            es: { label: "ES", variants: ["300h Exquisite", "300h Luxury"], base: 63.0 },
            nx: { label: "NX", variants: ["350h Exquisite", "350h Luxury", "350h F-Sport"], base: 69.5 },
            rx: { label: "RX", variants: ["350h Premium", "500h F-Sport Performance"], base: 96.0 },
            lx: { label: "LX", variants: ["500d Luxury Line"], base: 282.0 }
        }
    },
    porsche: {
        label: "Porsche",
        models: {
            macan: { label: "Macan", variants: ["Standard", "S", "GTS"], base: 88.0 },
            cayenne: { label: "Cayenne", variants: ["Standard", "Coupe", "E-Hybrid"], base: 136.0 },
            panamera: { label: "Panamera", variants: ["Standard", "GTS", "Turbo S"], base: 168.0 },
            taycan: { label: "Taycan EV", variants: ["Standard", "4S", "Turbo", "Turbo S"], base: 160.0 },
            "911": { label: "911 Carrera", variants: ["Carrera S", "Carrera GTS", "GT3 RS", "Turbo S"], base: 195.0 }
        }
    },
    ferrari: {
        label: "Ferrari",
        models: {
            roma: { label: "Roma", variants: ["3.9 V8 Coupe", "Spider"], base: 376.0 },
            "296_gtb": { label: "296 GTB", variants: ["3.0 V6 Hybrid", "Assetto Fiorano"], base: 540.0 },
            sf90: { label: "SF90 Stradale", variants: ["4.0 V8 Hybrid Coupe", "Spider"], base: 750.0 },
            f8: { label: "F8 Tributo (Discontinued)", variants: ["3.9 V8 Coupe", "Spider"], base: 402.0 }
        }
    },
    lamborghini: {
        label: "Lamborghini",
        models: {
            urus: { label: "Urus", variants: ["S V8", "Performante V8", "SE Hybrid"], base: 418.0 },
            huracan: { label: "Huracan", variants: ["EVO RWD", "EVO AWD", "Tecnica", "Sterrato"], base: 340.0 },
            revuelto: { label: "Revuelto", variants: ["6.5 V12 Hybrid Coupe"], base: 890.0 }
        }
    },
    bentley: {
        label: "Bentley",
        models: {
            continental: { label: "Continental GT", variants: ["V8 Coupe", "W12 Speed Coupe"], base: 390.0 },
            bentayga: { label: "Bentayga", variants: ["V8 SUV", "EWB Azure"], base: 410.0 },
            flying_spur: { label: "Flying Spur", variants: ["V8 Sedan", "W12 Mulliner"], base: 350.0 }
        }
    },
    rollsroyce: {
        label: "Rolls-Royce",
        models: {
            ghost: { label: "Ghost", variants: ["V12 Series II", "Extended LWB", "Black Badge"], base: 700.0 },
            phantom: { label: "Phantom", variants: ["V12 Sedan", "Extended LWB"], base: 950.0 },
            cullinan: { label: "Cullinan", variants: ["V12 SUV", "Black Badge SUV"], base: 750.0 },
            spectre: { label: "Spectre EV", variants: ["Electric Coupe"], base: 750.0 }
        }
    },
    astonmartin: {
        label: "Aston Martin",
        models: {
            vantage: { label: "Vantage", variants: ["4.0 V8 Coupe", "F1 Edition", "V12 Vantage"], base: 295.0 },
            dbx: { label: "DBX", variants: ["V8 SUV", "DBX707 SUV"], base: 382.0 },
            db12: { label: "DB12", variants: ["4.0 V8 Coupe"], base: 460.0 }
        }
    },
    maserati: {
        label: "Maserati",
        models: {
            ghibli: { label: "Ghibli", variants: ["GT Hybrid", "Modena V6", "Trofeo V8"], base: 120.0 },
            levante: { label: "Levante", variants: ["GT Hybrid", "Modena V6", "Trofeo V8"], base: 148.0 },
            grecale: { label: "Grecale", variants: ["GT", "Modena", "Trofeo"], base: 96.0 },
            quattroporte: { label: "Quattroporte", variants: ["Modena V6", "Trofeo V8"], base: 172.0 }
        }
    },
    mclaren: {
        label: "McLaren",
        models: {
            mclaren_gt: { label: "GT", variants: ["4.0 V8 Coupe"], base: 372.0 },
            artura: { label: "Artura", variants: ["3.0 V6 Hybrid Coupe"], base: 512.0 },
            "750s": { label: "750S", variants: ["4.0 V8 Coupe", "Spider"], base: 590.0 }
        }
    },
    fiat: {
        label: "Fiat (Discontinued)",
        models: {
            punto: { label: "Punto / Abarth Punto", variants: ["Active 1.2", "Dynamic 1.2", "Emotion 1.3 Diesel", "Abarth 1.4 T-Jet"], base: 6.8 },
            linea: { label: "Linea", variants: ["Active", "Dynamic", "Emotion", "T-Jet Active", "T-Jet Emotion"], base: 9.8 },
            palio: { label: "Palio", variants: ["ELX 1.2", "Sports 1.6", "Stile 1.1", "Adventure 1.6"], base: 4.0 },
            uno: { label: "Uno", variants: ["1.0 Trend", "1.7 Diesel ELX"], base: 2.5 }
        }
    },
    chevrolet: {
        label: "Chevrolet (Discontinued)",
        models: {
            beat: { label: "Beat", variants: ["PS 1.2 Petrol", "LS 1.2 Petrol", "LT 1.2 Petrol", "LTZ 1.2 Petrol", "LS Diesel", "LT Diesel"], base: 5.2 },
            spark: { label: "Spark", variants: ["Base 1.0", "LS 1.0", "LT 1.0"], base: 3.8 },
            cruze: { label: "Cruze", variants: ["LT MT Diesel", "LTZ MT Diesel", "LTZ AT Diesel"], base: 14.5 },
            tavera: { label: "Tavera", variants: ["Neo Std 10Str", "LS 7Str", "LT 9Str", "Max 10Str"], base: 9.2 },
            optra: { label: "Optra / Magnum", variants: ["1.6 Royale", "Magnum 2.0 LS Diesel", "Magnum 2.0 LT Diesel"], base: 8.8 }
        }
    },
    ford: {
        label: "Ford (Discontinued)",
        models: {
            figo: { label: "Figo", variants: ["LXi", "EXi", "ZXi", "Titanium", "Titanium+", "Trend Diesel", "Titanium Diesel"], base: 6.5 },
            aspire: { label: "Figo Aspire", variants: ["Ambient", "Trend", "Titanium", "Titanium+", "Trend Diesel", "Titanium Diesel"], base: 7.2 },
            ecosport: { label: "EcoSport", variants: ["Ambiente 1.5", "Trend 1.5", "Titanium 1.5", "Titanium+ AT", "Sports 1.5 Diesel", "1.0 EcoBoost Titanium+"], base: 10.8 },
            endeavour: { label: "Endeavour", variants: ["2.2 Trend 4x2 AT", "2.2 Titanium 4x2 AT", "3.2 Titanium 4x4 AT", "2.0 Titanium+ 4x4 AT", "Sport Edition AT"], base: 33.0 },
            fiesta: { label: "Fiesta", variants: ["1.4 EXi", "1.6 ZXi", "1.6 SXi Sports", "1.5 TDCi Titanium"], base: 8.5 },
            ikon: { label: "Ikon", variants: ["1.3 LXi", "1.6 ZXi", "Flair 1.3", "1.4 TDCi EXi"], base: 4.8 }
        }
    },
    datsun: {
        label: "Datsun (Discontinued)",
        models: {
            go: { label: "Go", variants: ["D", "A", "T", "T(O)", "T CVT", "T(O) CVT"], base: 4.8 },
            go_plus: { label: "Go+", variants: ["D", "A", "T", "T(O)", "T CVT"], base: 5.5 },
            redi_go: { label: "Redi-Go", variants: ["D", "A", "T", "T(O)", "S", "1.0 T(O) AMT"], base: 3.8 }
        }
    },
    mitsubishi: {
        label: "Mitsubishi (Discontinued)",
        models: {
            lancer: { label: "Lancer", variants: ["1.5 GLXi", "2.0 SFX Diesel", "1.8 Invex AT"], base: 7.5 },
            cedia: { label: "Cedia", variants: ["Select 2.0", "Sports 2.0"], base: 9.8 },
            pajero: { label: "Pajero / Pajero Sport", variants: ["SFX 2.8 4x4", "Sport 2.5 MT 4x4", "Sport 2.5 AT 4x2"], base: 26.5 },
            outlander: { label: "Outlander", variants: ["2.4 4WD CVT", "2.4 MIVEC AT"], base: 28.0 }
        }
    },
    daewoo: {
        label: "Daewoo (Discontinued)",
        models: {
            matiz: { label: "Matiz", variants: ["SS", "SD", "SP"], base: 2.8 },
            cielo: { label: "Cielo", variants: ["GLMT", "GLEMT", "GLEAT"], base: 5.2 }
        }
    },
    opel: {
        label: "Opel (Discontinued)",
        models: {
            corsa: { label: "Corsa", variants: ["1.4 GLS", "1.6 GLS", "Sail 1.6", "Swing 1.6 Estate"], base: 5.0 },
            astra: { label: "Astra", variants: ["1.6 Fiel MT", "2.0 Club Diesel", "1.6 Club AT"], base: 7.2 }
        }
    },
    hindustanmotors: {
        label: "Hindustan Motors (Discontinued)",
        models: {
            ambassador: { label: "Ambassador", variants: ["1800 ISZ Classic", "1.5 DSZ Classic", "1.5 DLX Grand", "2.0 DSZ Grand", "Avigo 1.8"], base: 5.5 },
            contessa: { label: "Contessa", variants: ["1.8 GL", "2.0 DSL"], base: 6.8 }
        }
    },
    premier: {
        label: "Premier (Discontinued)",
        models: {
            padmini: { label: "Padmini", variants: ["Deluxe BE", "Safari Estate"], base: 1.5 },
            rio: { label: "Rio", variants: ["DX Petrol", "LX Diesel", "EX TDi Diesel"], base: 5.8 }
        }
    },
    mahindrareva: {
        label: "Mahindra Reva (Discontinued)",
        models: {
            reva: { label: "Reva / e2o", variants: ["Standard AC", "Classique", "e2o T2", "e2o Tech2", "e2o Plus P4", "e2o Plus P8 EV"], base: 5.0 }
        }
    },
    ssangyong: {
        label: "SsangYong (Discontinued)",
        models: {
            rexton: { label: "Rexton", variants: ["RX5 MT 4x4", "RX7 AT 4x4 AWD"], base: 22.0 }
        }
    },
    icml: {
        label: "ICML (Discontinued)",
        models: {
            rhino: { label: "Rhino Rx", variants: ["S1 10Str", "S2 9Str", "Winner 9Str Diesel"], base: 6.5 }
        }
    },
    ashokleyland: {
        label: "Ashok Leyland (Discontinued)",
        models: {
            stile: { label: "Stile", variants: ["LE 7Str", "LS 8Str", "LX 7Str Dual AC"], base: 8.5 }
        }
    }
};

// 2. Ordered Dropdowns Definition
const fieldsOrder = [
    'car-brand',
    'car-model',
    'car-variant',
    'car-year',
    'car-fuel',
    'car-transmission',
    'car-state',
    'car-kms',
    'car-owners'
];

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initHeroSection();
    initDependentDropdowns();
    initValuationCalculator();
    initQuickSearch();
    initFaqAccordion();
    initContactForm();
    initValuationWizard();
    initOnboardingDemo();
});

/**
 * Sticky Navigation Bar Shrink & Mobile Hamburger Menu
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');

    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Smooth hide/show on scroll direction
            if (window.scrollY > lastScrollY && window.scrollY > 150) {
                navbar.classList.add('nav-hidden');
            } else {
                navbar.classList.remove('nav-hidden');
            }
        }
        lastScrollY = window.scrollY;
    });

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    document.addEventListener('click', (e) => {
        if (navMenu && navMenu.classList.contains('active') && !navMenu.contains(e.target) && e.target !== hamburger) {
            navMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        }
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
            if (navMenu) navMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        });
    });
}

/**
 * Watch Demo Streaming notification
 */
function initHeroSection() {
    const demoBtn = document.getElementById('demo-btn');
    if (demoBtn) {
        demoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const notification = document.createElement('div');
            notification.className = 'demo-notification';
            notification.innerHTML = `
                <div class="notification-content">
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    <span>Connecting to Demo Stream...</span>
                </div>
            `;
            Object.assign(notification.style, {
                position: 'fixed', bottom: '30px', right: '30px',
                background: 'rgba(6, 11, 25, 0.95)', border: '1px solid rgba(0, 240, 255, 0.3)',
                color: '#FFFFFF', padding: '1rem 2rem', borderRadius: '12px',
                backdropFilter: 'blur(10px)', boxShadow: '0 10px 30px rgba(0, 240, 255, 0.15)',
                fontSize: '0.95rem', fontWeight: '600', display: 'flex',
                alignItems: 'center', gap: '0.75rem', zIndex: '1000',
                animation: 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
            });
            const style = document.createElement('style');
            style.textContent = `
                @keyframes slideInRight { from { transform: translateX(100px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
                @keyframes slideOutRight { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100px); opacity: 0; } }
            `;
            document.head.appendChild(style);
            document.body.appendChild(notification);
            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards';
                setTimeout(() => { notification.remove(); style.remove(); }, 400);
            }, 3000);
        });
    }
}

/**
 * Initializes step-by-step progressive enabling of dropdowns
 */
let tsBrand, tsModel, tsVariant, tsYear, tsFuel, tsTransmission, tsState, tsOwners;

function safeInitTomSelect(selector, config) {
    const el = document.querySelector(selector);
    if (el && el.tagName === 'SELECT') {
        if (el.tomselect) return el.tomselect;
        return new TomSelect(el, config);
    }
    return null;
}

function initDependentDropdowns() {
    // 1. Initialize Tom Select for Brand
    tsBrand = safeInitTomSelect('#car-brand', {
        valueField: 'name',
        labelField: 'name',
        searchField: ['name'],
        placeholder: 'Select Brand',
        onDelete: () => false,
        onChange: function(value) {
            if (value) {
                this.blur();
                // Fetch models for this brand
                loadModels(value);
                if (tsModel) tsModel.enable();
            } else {
                resetFromField('car-model');
            }
        }
    });

    // Preload brands list from API immediately
    if (tsBrand) {
        fetch('/api/brands-list')
            .then(response => response.json())
            .then(brands => {
                tsBrand.clearOptions();
                tsBrand.addOptions(brands);
            }).catch(err => console.error("Error loading brands: ", err));
    }

    // 2. Initialize Tom Select for Model
    tsModel = safeInitTomSelect('#car-model', {
        valueField: 'name',
        labelField: 'name',
        searchField: ['name'],
        placeholder: 'Select Model',
        disabled: true,
        onDelete: () => false,
        onChange: function(value) {
            if (value) {
                this.blur();
                loadVariants(tsBrand.getValue(), value);
                if (tsVariant) tsVariant.enable();
            } else {
                resetFromField('car-variant');
            }
        }
    });

    // 3. Initialize Tom Select for Variant
    tsVariant = safeInitTomSelect('#car-variant', {
        valueField: 'name',
        labelField: 'name',
        searchField: ['name'],
        placeholder: 'Select Variant',
        disabled: true,
        onDelete: () => false,
        onChange: function(value) {
            if (value) {
                this.blur();
                // Auto fill fuel/transmission based on selection
                const optData = tsVariant.options[value];
                if (optData) {
                    if (optData.fuel && tsFuel && tsFuel.setValue) {
                        tsFuel.setValue(optData.fuel.toLowerCase());
                    }
                    if (optData.transmission && tsTransmission && tsTransmission.setValue) {
                        tsTransmission.setValue(optData.transmission.toLowerCase());
                    }
                }
                
                // If on the valuation wizard page, load full specifications
                if (document.getElementById('technical-specs-panel')) {
                    loadSpecifications(tsBrand.getValue(), tsModel.getValue(), value);
                }
                
                loadYears(tsBrand.getValue(), tsModel.getValue(), value);
                if (tsYear) tsYear.enable();
            } else {
                resetFromField('car-year');
                const panel = document.getElementById('technical-specs-panel');
                if (panel) panel.style.display = 'none';
            }
        }
    });

    // 4. Initialize Tom Select for Year
    tsYear = safeInitTomSelect('#car-year', {
        valueField: 'year',
        labelField: 'year',
        searchField: ['year'],
        placeholder: 'Select Year',
        controlInput: null,
        onDelete: () => false,
        disabled: true,
        onChange: function(value) {
            if (value) {
                this.blur();
                if (tsFuel) {
                    tsFuel.enable();
                } else if (tsState) {
                    tsState.enable();
                }
            } else {
                if (tsFuel) {
                    resetFromField('car-fuel');
                } else {
                    resetFromField('car-state');
                }
            }
        }
    });

    // 5. Initialize Tom Select for Fuel
    tsFuel = safeInitTomSelect('#car-fuel', {
        placeholder: 'Select Fuel Type',
        controlInput: null,
        onDelete: () => false,
        disabled: true,
        onChange: function(value) {
            if (value) {
                this.blur();
                if (tsTransmission) tsTransmission.enable();
            } else {
                resetFromField('car-transmission');
            }
        }
    });

    // 6. Initialize Tom Select for Transmission
    tsTransmission = safeInitTomSelect('#car-transmission', {
        placeholder: 'Select Transmission',
        controlInput: null,
        onDelete: () => false,
        disabled: true,
        onChange: function(value) {
            if (value) {
                this.blur();
                if (tsState) tsState.enable();
            } else {
                resetFromField('car-state');
            }
        }
    });

    // 7. Initialize Tom Select for State
    tsState = safeInitTomSelect('#car-state', {
        valueField: 'name',
        labelField: 'name',
        searchField: ['name'],
        placeholder: 'Select State / UT',
        disabled: true,
        onDelete: () => false,
        onChange: function(value) {
            const kmsInput = document.getElementById('car-kms');
            if (value) {
                this.blur();
                if (kmsInput) kmsInput.disabled = false;
            } else {
                if (kmsInput) {
                    kmsInput.value = '';
                    kmsInput.disabled = true;
                }
                resetFromField('car-owners');
            }
        }
    });

    if (tsState) {
        fetch('/api/states-list')
            .then(response => response.json())
            .then(states => {
                tsState.clearOptions();
                tsState.addOptions(states);
            }).catch(err => console.error("Error loading states: ", err));
    }

    // Kms Driven input listener
    const kmsInput = document.getElementById('car-kms');
    if (kmsInput) {
        kmsInput.addEventListener('input', () => {
            const val = kmsInput.value.trim();
            if (val !== "" && !isNaN(val) && parseFloat(val) >= 0) {
                if (tsOwners) tsOwners.enable();
            } else {
                resetFromField('car-owners');
            }
        });
    }

    // 8. Initialize Tom Select for Owners
    tsOwners = safeInitTomSelect('#car-owners', {
        placeholder: 'Select Owners',
        controlInput: null,
        onDelete: () => false,
        disabled: true,
        onChange: function(value) {
            if (value) {
                this.blur();
            }
            const calculateBtn = document.getElementById('calculate-btn');
            if (calculateBtn) {
                calculateBtn.disabled = !value;
            }
        }
    });

    // Disable initially
    const calculateBtn = document.getElementById('calculate-btn');
    if (calculateBtn) calculateBtn.disabled = true;

    // Prefill logic from URL parameters
    const params = new URLSearchParams(window.location.search);
    const preBrand = params.get('brand');
    const preModel = params.get('model');
    const preVariant = params.get('variant');

    if (preBrand && tsBrand) {
        fetch(`/api/models-list?brand_id=${encodeURIComponent(preBrand)}`)
            .then(r => r.json())
            .then(models => {
                if (tsModel) {
                    tsModel.addOptions(models);
                    tsBrand.setValue(preBrand);
                    tsModel.enable();
                }
                
                if (preModel) {
                    fetch(`/api/variants-list?model_id=${encodeURIComponent(preModel)}`)
                        .then(r => r.json())
                        .then(variants => {
                            if (tsVariant) {
                                tsVariant.addOptions(variants);
                                tsModel.setValue(preModel);
                                tsVariant.enable();
                            }
                            
                            if (preVariant && tsVariant) {
                                tsVariant.setValue(preVariant);
                            }
                        }).catch(err => console.error("Prefill error loading variants: ", err));
                }
            }).catch(err => console.error("Prefill error loading models: ", err));
    }
}

function loadModels(brand) {
    if (!tsModel) return;
    tsModel.clear();
    tsModel.clearOptions();
    tsModel.disable();
    fetch(`/api/models-list?brand_id=${encodeURIComponent(brand)}`)
        .then(response => response.json())
        .then(models => {
            tsModel.addOptions(models);
            tsModel.enable();
        }).catch(err => console.error("Error loading models: ", err));
}

function loadVariants(brand, model) {
    if (!tsVariant) return;
    tsVariant.clear();
    tsVariant.clearOptions();
    tsVariant.disable();
    fetch(`/api/variants-list?model_id=${encodeURIComponent(model)}&brand=${encodeURIComponent(brand)}`)
        .then(response => response.json())
        .then(variants => {
            tsVariant.addOptions(variants);
            tsVariant.enable();
        }).catch(err => console.error("Error loading variants: ", err));
}

function loadYears(brand, model, variant) {
    if (!tsYear) return;
    tsYear.clear();
    tsYear.clearOptions();
    tsYear.disable();
    fetch(`/api/production-years?brand=${encodeURIComponent(brand)}&model=${encodeURIComponent(model)}&variant=${encodeURIComponent(variant)}`)
        .then(response => response.json())
        .then(years => {
            const options = years.map(y => ({ year: y.toString() }));
            tsYear.addOptions(options);
            tsYear.enable();
        }).catch(err => console.error("Error loading years: ", err));
}

function loadSpecifications(brand, model, variant) {
    fetch(`/api/spec?brand=${encodeURIComponent(brand)}&model=${encodeURIComponent(model)}&variant=${encodeURIComponent(variant)}`)
        .then(r => r.json())
        .then(res => {
            if (res.status === 'success') {
                const spec = res.spec;
                const setEl = (id, val) => {
                    const el = document.getElementById(id);
                    if (el) el.textContent = val || 'N/A';
                };
                const setBoolEl = (id, val) => {
                    const el = document.getElementById(id);
                    if (el) {
                        const clean = String(val || '').trim().toLowerCase();
                        if (clean === 'yes' || clean === 'y' || clean === 'true' || clean === '1' || (id === 'spec-airbags' && parseInt(val) > 0)) {
                            el.textContent = '✅';
                        } else {
                            el.textContent = '❌';
                        }
                    }
                };
                setEl('spec-fuel', spec.fuel_type);
                setEl('spec-trans', spec.transmission);
                setEl('spec-cc', spec.engine_capacity);
                setEl('spec-power', spec.power);
                setEl('spec-torque', spec.torque);
                setEl('spec-mileage', spec.mileage);
                setEl('spec-body', spec.body_type);
                setEl('spec-wheelbase', spec.wheelbase);
                setEl('spec-gc', spec.ground_clearance);
                setEl('spec-boot', spec.boot_space);
                
                setBoolEl('spec-abs', spec.abs);
                setBoolEl('spec-airbags', spec.airbags);
                setBoolEl('spec-sunroof', spec.sunroof);
                setBoolEl('spec-cruise', spec.cruise_control);
                setBoolEl('spec-rev-camera', spec.reverse_camera);
                setBoolEl('spec-android-auto', spec.android_auto);
                setBoolEl('spec-apple-carplay', spec.apple_carplay);
                setBoolEl('spec-esp', spec.esp);
                setBoolEl('spec-tpms', spec.tpms);
                setBoolEl('spec-hill-assist', spec.hill_assist);
                setBoolEl('spec-fog-lamps', spec.fog_lamps);
                setBoolEl('spec-adas', spec.adas);
                setBoolEl('spec-power-steering', spec.power_steering);
                setBoolEl('spec-climate-control', spec.automatic_climate_control);
                setBoolEl('spec-traction-control', spec.traction_control);
                setBoolEl('spec-parking-sensors', spec.parking_sensors);
                
                const fuelTypeInput = document.getElementById('car-fuel');
                if (fuelTypeInput) fuelTypeInput.value = spec.fuel_type;
                const transInput = document.getElementById('car-transmission');
                if (transInput) transInput.value = spec.transmission;
                
                const panel = document.getElementById('technical-specs-panel');
                if (panel) panel.style.display = 'block';
            }
        }).catch(err => console.error("Error loading specifications: ", err));
}

function resetFromField(fieldId) {
    const fields = ['car-model', 'car-variant', 'car-year', 'car-fuel', 'car-transmission', 'car-state', 'car-kms', 'car-owners'];
    const idx = fields.indexOf(fieldId);
    if (idx === -1) return;

    for (let i = idx; i < fields.length; i++) {
        const id = fields[i];
        if (id === 'car-kms') {
            const kmsInput = document.getElementById(id);
            if (kmsInput) {
                kmsInput.value = '';
                kmsInput.disabled = true;
            }
        } else {
            const selectEl = document.getElementById(id);
            if (selectEl && selectEl.tomselect) {
                selectEl.tomselect.clear();
                selectEl.tomselect.clearOptions();
                selectEl.tomselect.disable();
            }
        }
    }
    const calculateBtn = document.getElementById('calculate-btn');
    if (calculateBtn) calculateBtn.disabled = true;
}

/**
 * AI Valuation Calculator operations
 */
function initValuationCalculator() {
    const form = document.getElementById('valuation-form');
    if (!form) return;

    const calculateBtn = document.getElementById('calculate-btn');
    const resultBox = document.getElementById('valuation-result-box');
    const resetBtn = document.getElementById('reset-btn');

    // Result target spans
    const resCarName = document.getElementById('result-car-name');
    const resMeta = document.getElementById('result-meta');
    const resPriceRange = document.getElementById('result-price-range');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        calculateBtn.disabled = true;
        calculateBtn.innerHTML = 'Analyzing Market Trends <i class="fa-solid fa-spinner fa-spin"></i>';

        setTimeout(() => {
            const brandSelect = document.getElementById('car-brand');
            const modelSelect = document.getElementById('car-model');
            const variantSelect = document.getElementById('car-variant');
            const yearSelect = document.getElementById('car-year');
            const fuelSelect = document.getElementById('car-fuel');
            const transmissionSelect = document.getElementById('car-transmission');
            const stateSelect = document.getElementById('car-state');
            const kmsInput = document.getElementById('car-kms');
            const ownersSelect = document.getElementById('car-owners');

            const brandText = brandSelect.options[brandSelect.selectedIndex].text;
            const modelText = modelSelect.options[modelSelect.selectedIndex].text;
            const variantText = variantSelect.options[variantSelect.selectedIndex].text;
            const yearText = yearSelect.value;
            const fuelText = fuelSelect.options[fuelSelect.selectedIndex].text;
            const transmissionText = transmissionSelect.options[transmissionSelect.selectedIndex].text;
            const stateText = stateSelect.options[stateSelect.selectedIndex].text;

            const year = parseInt(yearSelect.value);
            const kms = parseInt(kmsInput.value);
            const owners = parseInt(ownersSelect.value);

            // Fetch variant ex-showroom price
            let basePrice = 8.5; // fallback
            const variantVal = variantSelect.value;
            if (tsVariant && tsVariant.options[variantVal] && tsVariant.options[variantVal].price) {
                basePrice = tsVariant.options[variantVal].price / 100000;
            }

            // 1. Age factor (Depreciation percentage based on standard curves)
            const currentYear = 2026;
            const age = currentYear - year;
            let ageFactor = 1.0;
            if (age > 0) {
                ageFactor = Math.max(0.20, 1.0 - (age * 0.085));
            }

            // 2. Kilometers factor (Standard wear indexing)
            let kmsFactor = 1.0;
            if (kms > 0) {
                kmsFactor = Math.max(0.60, 1.0 - (kms * 0.000003));
            }

            // 3. Fuel type index
            let fuelFactor = 1.0;
            if (fuelSelect.value === 'hybrid' || fuelSelect.value === 'electric') {
                fuelFactor = 1.08;
            } else if (fuelSelect.value === 'cng' || fuelSelect.value === 'lpg') {
                fuelFactor = 0.94;
            }

            // 4. Owners factor
            let ownersFactor = 1.0;
            if (owners === 2) ownersFactor = 0.90;
            else if (owners === 3) ownersFactor = 0.82;
            else if (owners === 4) ownersFactor = 0.74;
            else if (owners === 5) ownersFactor = 0.65;
            else if (owners >= 6) ownersFactor = 0.52;

            // Compute Estimated Value
            let estimatedValue = basePrice * ageFactor * kmsFactor * fuelFactor * ownersFactor;
            let lowRange = estimatedValue * 0.93;
            let highRange = estimatedValue * 1.07;

            // Formatting
            let lowStr = lowRange >= 100 ? `₹ ${(lowRange/100).toFixed(2)} Cr` : `₹ ${lowRange.toFixed(2)} Lakh`;
            let highStr = highRange >= 100 ? `₹ ${(highRange/100).toFixed(2)} Cr` : `₹ ${highRange.toFixed(2)} Lakh`;

            // Render Output card
            resCarName.textContent = `${brandText} ${modelText} ${variantText}`;
            resMeta.textContent = `${yearText} Model, ${fuelText}, ${transmissionText}, ${kms.toLocaleString('en-IN')} km, registered in ${stateText} (${owners} Owner)`;
            resPriceRange.textContent = `${lowStr} - ${highStr}`;

            resultBox.style.display = 'block';
            resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            calculateBtn.disabled = false;
            calculateBtn.innerHTML = 'Get AI Valuation <i class="fa-solid fa-microchip"></i>';
        }, 1500);
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            form.reset();
            resetFromField('car-model');
            resultBox.style.display = 'none';
            form.scrollIntoView({ behavior: 'smooth' });
        });
    }
}

/**
 * Multi-Step Valuation Wizard Logic & Field Validations
 */
let currentValuedCarId = null;

function initValuationWizard() {
    const wizardForm = document.getElementById('valuation-wizard-form');
    if (!wizardForm) return;

    // 1. Populate years for registration details
    const purchaseYearSelect = document.getElementById('car-purchase-year');
    const regYearSelect = document.getElementById('car-reg-year');
    const currentYear = 2026;
    [purchaseYearSelect, regYearSelect].forEach(sel => {
        if (sel) {
            sel.innerHTML = `<option value="" disabled selected>Select Year</option>`;
            for (let y = currentYear; y >= 1995; y--) {
                const opt = document.createElement('option');
                opt.value = y;
                opt.textContent = y;
                sel.appendChild(opt);
            }
        }
    });

    // 2. Setup condition sliders syncs
    const sliders = [
        { slider: 'outer-body-slider', display: 'outer-body-val' },
        { slider: 'inner-body-slider', display: 'inner-body-val' },
        { slider: 'seat-quality-slider', display: 'seat-quality-val' },
        { slider: 'infotainment-slider', display: 'infotainment-val' }
    ];
    sliders.forEach(pair => {
        const sEl = document.getElementById(pair.slider);
        const dEl = document.getElementById(pair.display);
        if (sEl && dEl) {
            sEl.addEventListener('input', () => {
                dEl.textContent = sEl.value + '%';
            });
        }
    });

    // 3. Wizard Stepper panels toggle controller
    let activeStep = 1;
    const stepsCount = 4;
    
    const nextBtn = document.getElementById('wizard-next-btn');
    const prevBtn = document.getElementById('wizard-prev-btn');
    const submitBtn = document.getElementById('wizard-submit-btn');
    
    function toggleWizardStep(stepNum) {
        document.querySelectorAll('.wizard-step-panel').forEach(p => p.classList.remove('active'));
        const targetPanel = document.querySelector(`.wizard-step-panel[data-step="${stepNum}"]`);
        if (targetPanel) targetPanel.classList.add('active');
        
        document.querySelectorAll('.step-indicator').forEach(ind => {
            const stepVal = parseInt(ind.getAttribute('data-step'));
            if (stepVal <= stepNum) {
                ind.classList.add('active');
            } else {
                ind.classList.remove('active');
            }
        });
        
        if (stepNum === 1) {
            if (prevBtn) prevBtn.style.display = 'none';
            if (nextBtn) nextBtn.style.display = 'inline-block';
            if (submitBtn) submitBtn.style.display = 'none';
        } else if (stepNum === stepsCount) {
            if (prevBtn) prevBtn.style.display = 'inline-block';
            if (nextBtn) nextBtn.style.display = 'none';
            if (submitBtn) submitBtn.style.display = 'inline-block';
        } else {
            if (prevBtn) prevBtn.style.display = 'inline-block';
            if (nextBtn) nextBtn.style.display = 'inline-block';
            if (submitBtn) submitBtn.style.display = 'none';
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (validateStepInputs(activeStep)) {
                if (activeStep < stepsCount) {
                    activeStep++;
                    toggleWizardStep(activeStep);
                    window.scrollTo({ top: wizardForm.offsetTop - 100, behavior: 'smooth' });
                }
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (activeStep > 1) {
                activeStep--;
                toggleWizardStep(activeStep);
                window.scrollTo({ top: wizardForm.offsetTop - 100, behavior: 'smooth' });
            }
        });
    }

    // 4. Formatting registration plate input automatically into uppercase alphanumeric HP01AB1234
    const regInput = document.getElementById('car-reg-no');
    if (regInput) {
        regInput.addEventListener('input', (e) => {
            let val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
            if (val.length > 10) val = val.substring(0, 10);
            e.target.value = val;
        });
    }

    // 5. Toggle Insurance conditional inputs
    const insSelect = document.getElementById('car-insurance');
    const insFields = document.querySelectorAll('.insurance-field');
    const insTypeSel = document.getElementById('car-insurance-type');
    const insExpiryInput = document.getElementById('car-insurance-expiry');
    if (insSelect) {
        insSelect.addEventListener('change', () => {
            if (insSelect.value === 'yes') {
                insFields.forEach(f => f.style.display = 'flex');
                if (insTypeSel) insTypeSel.required = true;
                if (insExpiryInput) insExpiryInput.required = true;
            } else {
                insFields.forEach(f => f.style.display = 'none');
                if (insTypeSel) { insTypeSel.required = false; insTypeSel.selectedIndex = 0; }
                if (insExpiryInput) { insExpiryInput.required = false; insExpiryInput.value = ''; }
            }
        });
    }

    // 6. Toggle Accident conditional inputs
    const accSelect = document.getElementById('car-accidents');
    const accFields = document.querySelectorAll('.accident-field');
    const accSevSel = document.getElementById('car-accident-severity');
    if (accSelect) {
        accSelect.addEventListener('change', () => {
            if (accSelect.value === 'yes') {
                accFields.forEach(f => f.style.display = 'flex');
                if (accSevSel) accSevSel.required = true;
            } else {
                accFields.forEach(f => f.style.display = 'none');
                if (accSevSel) { accSevSel.required = false; accSevSel.selectedIndex = 0; }
            }
        });
    }

    // 7. Handle form submit (save to SQLite and show AI valuation results)
    wizardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!validateStepInputs(activeStep)) return;

        const formData = new FormData(wizardForm);
        const data = {};
        formData.forEach((val, key) => {
            data[key] = val;
        });
        
        // Add checkboxes explicitly
        document.querySelectorAll('#valuation-wizard-form input[type="checkbox"]').forEach(chk => {
            data[chk.name] = chk.checked ? 'Yes' : 'No';
        });

        // Hide form and stepper, show AI loading screen
        wizardForm.style.display = 'none';
        const stepper = document.querySelector('.wizard-stepper');
        if (stepper) stepper.style.display = 'none';
        
        const loadingScreen = document.getElementById('ai-loading-screen');
        if (loadingScreen) loadingScreen.style.display = 'block';

        const statusText = document.getElementById('ai-loading-status');
        
        const setStepActive = (stepNum, text) => {
            if (statusText) statusText.textContent = text;
            const stepDiv = document.getElementById(`load-step-${stepNum}`);
            const stepIcon = document.getElementById(`icon-step-${stepNum}`);
            if (stepDiv && stepIcon) {
                stepDiv.style.color = "var(--primary)";
                stepIcon.className = "fa-solid fa-spinner fa-spin";
            }
        };

        const setStepComplete = (stepNum) => {
            const stepDiv = document.getElementById(`load-step-${stepNum}`);
            const stepIcon = document.getElementById(`icon-step-${stepNum}`);
            if (stepDiv && stepIcon) {
                stepDiv.style.color = "var(--accent-emerald)";
                stepIcon.className = "fa-solid fa-circle-check";
            }
        };

        // Step 1: Parsing
        setStepActive(1, "Extracting and mapping 24 vehicle attributes...");
        
        setTimeout(() => {
            setStepComplete(1);
            setStepActive(2, "Applying scaling metrics and encoding variables...");
            
            setTimeout(() => {
                setStepComplete(2);
                setStepActive(3, "Evaluating configurations with Random Forest decision trees...");
                
                setTimeout(() => {
                    setStepComplete(3);
                    setStepActive(4, "Compiling Dynamic Appraisal Report PDF...");
                    
                    // Post calculations to flask backend
                    fetch('/valuation', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(data)
                    })
                    .then(r => r.json())
                    .then(res => {
                        setTimeout(() => {
                            setStepComplete(4);
                            
                            setTimeout(() => {
                                if (loadingScreen) loadingScreen.style.display = 'none';
                                
                                if (res.status === 'success') {
                                    currentValuedCarId = res.car_id;
                                    const favIcon = document.getElementById('result-fav-icon');
                                    const favText = document.getElementById('result-fav-text');
                                    if (favIcon) favIcon.className = 'fa-regular fa-star';
                                    if (favText) favText.textContent = 'Favorite';
                                    
                                    const box = document.getElementById('valuation-result-box');
                                    if (box) box.style.display = 'block';
                                    
                                    const rData = res.results;
                                    const resCarName = document.getElementById('result-car-name');
                                    const resMeta = document.getElementById('result-meta');
                                    if (resCarName) resCarName.textContent = `${data.brand} ${data.model}`;
                                    if (resMeta) resMeta.textContent = `${data.manufacturing_year} • ${data.variant} Trim (${data.colour})`;
                                    
                                    const setVal = (id, text) => {
                                        const el = document.getElementById(id);
                                        if (el) el.textContent = text;
                                    };
                                    
                                    setVal('result-price', '₹ ' + rData.estimated_market_value.toLocaleString('en-IN'));
                                    setVal('result-expected', '₹ ' + rData.expected_selling_price.toLocaleString('en-IN'));
                                    setVal('result-range', '₹ ' + rData.fair_price_low.toLocaleString('en-IN') + ' - ₹ ' + rData.fair_price_high.toLocaleString('en-IN'));
                                    
                                    setVal('result-score', `${rData.ai_valuation_score}/100`);
                                    setVal('result-confidence', `${rData.confidence_score}%`);
                                    setVal('result-depreciation', `${rData.depreciation_percentage}%`);
                                    setVal('result-demand', `${rData.demand_score}% Score`);
                                    
                                    setVal('future-1-price', '₹ ' + rData.future_1.toLocaleString('en-IN'));
                                    setVal('future-2-price', '₹ ' + rData.future_2.toLocaleString('en-IN'));
                                    setVal('future-3-price', '₹ ' + rData.future_3.toLocaleString('en-IN'));
                                    
                                    setVal('result-selling-speed', `${rData.selling_time_label} (${rData.selling_time_days})`);
                                    
                                    setVal('strategy-buyer', rData.buyer_recom);
                                    setVal('strategy-seller', rData.seller_recom);
                                    setVal('strategy-maint', rData.maintenance_tips);
                                    setVal('strategy-repairs', rData.repair_tips);
                                    
                                    setVal('result-recom', rData.recom_reason);
                                    
                                    const viewReportLink = document.getElementById('result-view-report-link');
                                    if (viewReportLink) viewReportLink.setAttribute('href', `/report/${res.car_id}`);
                                    
                                    // Animate trend chart
                                    const chartCtxEl = document.getElementById('resultTrendChart');
                                    if (chartCtxEl) {
                                        const chartCtx = chartCtxEl.getContext('2d');
                                        const currentYr = 2026;
                                        if (window.priceTrendChartInstance) {
                                            window.priceTrendChartInstance.destroy();
                                        }
                                        window.priceTrendChartInstance = new Chart(chartCtx, {
                                            type: 'line',
                                            data: {
                                                labels: [currentYr - 4, currentYr - 3, currentYr - 2, currentYr - 1, currentYr],
                                                datasets: [{
                                                    data: rData.trend_prices,
                                                    borderColor: '#00D9FF',
                                                    borderWidth: 2,
                                                    backgroundColor: 'rgba(0, 217, 255, 0.04)',
                                                    fill: true,
                                                    tension: 0.35,
                                                    pointBackgroundColor: '#009DFF'
                                                }]
                                            },
                                            options: {
                                                responsive: true,
                                                maintainAspectRatio: false,
                                                plugins: { legend: { display: false } },
                                                scales: {
                                                    x: { ticks: { color: '#4B5563', font: { size: 9 } } },
                                                    y: { 
                                                        ticks: { 
                                                            color: '#4B5563', 
                                                            font: { size: 9 },
                                                            callback: function(val) {
                                                                if (val >= 100000) return '₹' + (val / 100000).toFixed(1) + 'L';
                                                                return '₹' + val.toLocaleString('en-IN');
                                                            }
                                                        } 
                                                    }
                                                }
                                            }
                                        });
                                    }
                                } else {
                                    alert("Appraisal calculation failed: " + (res.message || "Unknown error"));
                                    wizardForm.style.display = 'block';
                                    if (stepper) stepper.style.display = 'flex';
                                }
                            }, 800);
                        }, 800);
                    })
                    .catch(err => {
                        if (loadingScreen) loadingScreen.style.display = 'none';
                        wizardForm.style.display = 'block';
                        if (stepper) stepper.style.display = 'flex';
                        console.error("Error running appraisal: ", err);
                        alert("A server error occurred during appraisal calculation.");
                    });
                }, 800);
            }, 800);
        }, 800);
    });

    // 8. Register result reset button
    const wizardResetBtn = document.getElementById('wizard-reset-btn');
    if (wizardResetBtn) {
        wizardResetBtn.addEventListener('click', () => {
            wizardForm.reset();
            resetFromField('car-model');
            activeStep = 1;
            toggleWizardStep(1);
            
            const resultBox = document.getElementById('valuation-result-box');
            if (resultBox) resultBox.style.display = 'none';

            window.scrollTo({ top: wizardForm.offsetTop - 100, behavior: 'smooth' });
        });
    }

    // 9. Add to Digital Garage button listener
    const btnAddGarage = document.getElementById('btn-add-to-garage');
    if (btnAddGarage) {
        btnAddGarage.addEventListener('click', () => {
            if (currentValuedCarId) {
                window.location.href = `/garage/add/${currentValuedCarId}`;
            }
        });
    }
}

window.toggleResultFavorite = function() {
    if (!currentValuedCarId) return;
    fetch(`/api/toggle-favorite/${currentValuedCarId}`, { method: 'POST' })
        .then(r => r.json())
        .then(res => {
            const icon = document.getElementById('result-fav-icon');
            const txt = document.getElementById('result-fav-text');
            if (res.status === 'added') {
                if (icon) icon.className = 'fa-solid fa-star';
                if (txt) txt.textContent = '✓ Favorited';
                showToastNotification('✓ Added to Favorites');
            } else if (res.status === 'removed') {
                if (icon) icon.className = 'fa-regular fa-star';
                if (txt) txt.textContent = 'Favorite';
                showToastNotification('Removed from Favorites');
            } else {
                alert(res.message || 'Please login to save favorites.');
            }
        });
};

window.showToastNotification = function(message) {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '2rem';
    toast.style.right = '2rem';
    toast.style.background = 'rgba(10, 15, 30, 0.95)';
    toast.style.border = '1px solid var(--accent)';
    toast.style.color = '#FFF';
    toast.style.padding = '0.85rem 1.5rem';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = '0 10px 25px rgba(0,240,255,0.2)';
    toast.style.zIndex = '9999';
    toast.style.fontSize = '0.9rem';
    toast.style.fontWeight = '600';
    toast.style.backdropFilter = 'blur(10px)';
    toast.style.animation = 'fadeInUp 0.3s ease-out';
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
};

/**
 * Value counter animator utility
 */
function animateValue(element, start, end, duration, prefix = '', suffix = '') {
    if (!element) return;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentVal = Math.floor(progress * (end - start) + start);
        element.innerHTML = prefix + currentVal.toLocaleString('en-IN') + suffix;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            element.innerHTML = prefix + end.toLocaleString('en-IN') + suffix;
        }
    };
    window.requestAnimationFrame(step);
}

/**
 * Circular progress ring fill animator
 */
function updateCircle(id, val, color) {
    const circle = document.getElementById(id);
    if (!circle) return;
    
    let current = 0;
    const interval = setInterval(() => {
        if (current >= val) {
            clearInterval(interval);
            current = val;
        }
        circle.style.background = `conic-gradient(${color} ${current}%, rgba(255,255,255,0.06) ${current}%)`;
        circle.querySelector('div').textContent = `${current}%`;
        current += Math.ceil((val - current) * 0.1) || 1;
    }, 20);
}

/**
 * Validates active wizard panel inputs before enabling the next button
 */
function validateStepInputs(stepNum) {
    const activePanel = document.querySelector(`.wizard-step-panel[data-step="${stepNum}"]`);
    if (!activePanel) return true;
    
    const requiredInputs = activePanel.querySelectorAll('[required]');
    let allValid = true;
    
    requiredInputs.forEach(input => {
        if (!input.checkValidity()) {
            input.reportValidity();
            allValid = false;
        }
        
        // Custom check for Registration Number length (Indian RCs are 9 or 10 characters long)
        if (input.id === 'car-reg-no') {
            const regVal = input.value.trim();
            if (regVal.length < 8 || regVal.length > 10) {
                input.setCustomValidity('Please enter a valid Registration Number (e.g. DL01AB1234)');
                input.reportValidity();
                allValid = false;
            } else {
                input.setCustomValidity('');
            }
        }
    });
    
    return allValid;
}

/**
 * Homepage Quick Car Search dependant selections
 */
let tsQuickBrand, tsQuickModel, tsQuickYear;

function initQuickSearch() {
    const brandSel = document.getElementById('quick-brand');
    const modelSel = document.getElementById('quick-model');
    const yearSel = document.getElementById('quick-year');
    const btn = document.getElementById('quick-search-btn');

    if (!brandSel || !modelSel || !yearSel || !btn) return;

    tsQuickBrand = new TomSelect('#quick-brand', {
        placeholder: 'Select Brand',
        preload: true,
        load: function(query, callback) {
            fetch('/api/brands-list')
                .then(response => response.json())
                .then(json => {
                    callback(json);
                }).catch(() => {
                    callback();
                });
        },
        onChange: function(value) {
            if (value) {
                tsQuickModel.clear();
                tsQuickModel.clearOptions();
                tsQuickModel.load(function(query, callback) {
                    fetch(`/api/models-list?brand_id=${encodeURIComponent(value)}`)
                        .then(response => response.json())
                        .then(json => {
                            callback(json);
                        }).catch(() => {
                            callback();
                        });
                });
                tsQuickModel.enable();
            } else {
                tsQuickModel.clear();
                tsQuickModel.clearOptions();
                tsQuickModel.disable();
                tsQuickYear.clear();
                tsQuickYear.clearOptions();
                tsQuickYear.disable();
            }
            btn.disabled = true;
        }
    });

    tsQuickModel = new TomSelect('#quick-model', {
        placeholder: 'Select Model',
        disabled: true,
        onChange: function(value) {
            if (value) {
                tsQuickYear.clear();
                tsQuickYear.clearOptions();
                tsQuickYear.load(function(query, callback) {
                    const currentYear = 2026;
                    const years = [];
                    for (let y = currentYear; y >= 1995; y--) {
                        years.push({ value: y, text: y });
                    }
                    callback(years);
                });
                tsQuickYear.enable();
            } else {
                tsQuickYear.clear();
                tsQuickYear.clearOptions();
                tsQuickYear.disable();
            }
            btn.disabled = true;
        }
    });

    tsQuickYear = new TomSelect('#quick-year', {
        placeholder: 'Select Year',
        disabled: true,
        valueField: 'value',
        labelField: 'text',
        searchField: ['text'],
        onChange: function(value) {
            btn.disabled = !value;
        }
    });

    btn.disabled = true;
}

/**
 * Homepage Accordion Slide Interactions
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item-redesign');
    const noResults = document.getElementById('faq-no-results');

    // Keep track of the currently active item
    let activeItem = null;

    // Save initial HTML content of question and answer text to restore during highlighting
    const initialTextMap = new Map();
    faqItems.forEach(item => {
        const qTextSpan = item.querySelector('.faq-q-text');
        const answerDiv = item.querySelector('.faq-answer-redesign');
        initialTextMap.set(item, {
            qText: qTextSpan ? qTextSpan.innerHTML : "",
            aText: answerDiv ? answerDiv.innerHTML : ""
        });
    });

    function closeItem(item) {
        item.classList.remove('active');
        const body = item.querySelector('.faq-body-redesign');
        const icon = item.querySelector('.faq-icon-redesign');
        if (body) {
            body.style.maxHeight = null;
        }
        if (icon) {
            icon.style.transform = 'rotate(0deg)';
        }
        if (activeItem === item) {
            activeItem = null;
        }
    }

    function openItem(item) {
        // Close previously active item
        if (activeItem && activeItem !== item) {
            closeItem(activeItem);
        }

        item.classList.add('active');
        const body = item.querySelector('.faq-body-redesign');
        const icon = item.querySelector('.faq-icon-redesign');
        if (body) {
            body.style.maxHeight = body.scrollHeight + 'px';
        }
        if (icon) {
            icon.style.transform = 'rotate(180deg)';
        }
        activeItem = item;

        // Auto-scroll the opened card smoothly into view
        setTimeout(() => {
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }

    function toggleItem(item) {
        if (item.classList.contains('active')) {
            closeItem(item);
        } else {
            openItem(item);
        }
    }

    faqItems.forEach((item, index) => {
        const header = item.querySelector('.faq-header-redesign');
        
        if (header) {
            header.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleItem(item);
            });
        }

        // Click on item itself toggles it
        item.addEventListener('click', (e) => {
            if (!item.classList.contains('active')) {
                openItem(item);
            }
        });

        // Keyboard Support: Arrow Up/Down, Enter, Esc
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                toggleItem(item);
            } else if (e.key === 'Escape') {
                e.preventDefault();
                closeItem(item);
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                const nextItem = faqItems[index + 1] || faqItems[0];
                nextItem.focus();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prevItem = faqItems[index - 1] || faqItems[faqItems.length - 1];
                prevItem.focus();
            }
        });
    });

    // Search input highlight & filtering
    const searchInput = document.getElementById('faq-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            let matchesCount = 0;

            faqItems.forEach(item => {
                const qTextSpan = item.querySelector('.faq-q-text');
                const answerDiv = item.querySelector('.faq-answer-redesign');
                
                const initials = initialTextMap.get(item);
                let qHTML = initials.qText;
                let aHTML = initials.aText;

                // Reset inner content
                if (qTextSpan) qTextSpan.innerHTML = qHTML;
                if (answerDiv) answerDiv.innerHTML = aHTML;

                if (!query) {
                    item.style.display = 'block';
                    matchesCount++;
                    return;
                }

                const rawQ = qTextSpan ? qTextSpan.textContent : "";
                const rawA = answerDiv ? answerDiv.textContent : "";

                const matchesQ = rawQ.toLowerCase().includes(query);
                const matchesA = rawA.toLowerCase().includes(query);

                if (matchesQ || matchesA) {
                    item.style.display = 'block';
                    matchesCount++;

                    // Highlight matched text
                    if (qTextSpan && matchesQ) {
                        const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
                        qTextSpan.innerHTML = rawQ.replace(regex, '<span class="highlight">$1</span>');
                    }
                    if (answerDiv && matchesA) {
                        const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
                        answerDiv.innerHTML = rawA.replace(regex, '<span class="highlight">$1</span>');
                    }
                } else {
                    item.style.display = 'none';
                    if (item.classList.contains('active')) {
                        closeItem(item);
                    }
                }
            });

            if (noResults) {
                noResults.style.display = matchesCount === 0 ? 'block' : 'none';
            }
        });
    }

    function escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
}

function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    function showContactToast(message, isSuccess = true) {
        const toast = document.createElement('div');
        toast.style.position = 'fixed';
        toast.style.bottom = '2rem';
        toast.style.right = '2rem';
        toast.style.background = isSuccess ? '#10B981' : '#EF4444';
        toast.style.color = '#FFFFFF';
        toast.style.padding = '1rem 1.5rem';
        toast.style.borderRadius = '12px';
        toast.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
        toast.style.zIndex = '999999';
        toast.style.fontSize = '0.9rem';
        toast.style.fontWeight = '600';
        toast.style.lineHeight = '1.5';
        toast.style.whiteSpace = 'pre-line';
        toast.style.animation = 'fadeInUp 0.3s ease-out';
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 5000);
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameVal = document.getElementById('contact-name').value.trim();
        const emailVal = document.getElementById('contact-email').value.trim();
        const subjectVal = document.getElementById('contact-subject').value.trim();
        const messageVal = document.getElementById('contact-message').value.trim();
        
        // Validation
        if (!nameVal || !emailVal || !subjectVal || !messageVal) {
            showContactToast('Please fill out all required fields.', false);
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
            showContactToast('Please enter a valid email address.', false);
            return;
        }
        
        // Extract CSRF Token from meta tag
        const csrfTokenMeta = document.querySelector('meta[name="csrf-token"]');
        const csrfToken = csrfTokenMeta ? csrfTokenMeta.getAttribute('content') : '';

        // Submit via AJAX
        fetch('/api/contact/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-Token': csrfToken
            },
            body: JSON.stringify({
                name: nameVal,
                email: emailVal,
                subject: subjectVal,
                message: messageVal
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            if (data.status === 'success') {
                showContactToast("✓ Thank you!\n\nYour inquiry has been sent successfully.\n\nWe'll contact you shortly.", true);
                contactForm.reset();
            } else {
                showContactToast(data.message || 'Unable to send message. Please try again later.', false);
            }
        })
        .catch(err => {
            console.error('Contact Form error:', err);
            showContactToast('Unable to send message. Please try again later.', false);
        });
    });
}



/**
 * Premium SaaS Guided Tour & Onboarding Demo Player
 */
function initOnboardingDemo() {
    // 1. Setup global CSS for Onboarding & Tour
    if (!document.getElementById('tour-style-node')) {
        const style = document.createElement('style');
        style.id = 'tour-style-node';
        style.textContent = `
            .tour-highlight {
                position: relative;
                z-index: 1000002 !important;
                box-shadow: 0 0 25px var(--accent) !important;
                pointer-events: none;
            }
            #tour-overlay {
                position: fixed;
                top: 0; left: 0; right: 0; bottom: 0;
                background: rgba(4, 6, 12, 0.85);
                backdrop-filter: blur(4px);
                z-index: 1000000;
                display: none;
                transition: all 0.3s;
            }
            .tour-popover {
                position: fixed;
                z-index: 1000005;
                background: rgba(10, 15, 30, 0.95);
                border: 1px solid rgba(0, 240, 255, 0.2);
                border-radius: 12px;
                padding: 1.5rem;
                width: 320px;
                box-shadow: 0 15px 35px rgba(0,0,0,0.6);
                backdrop-filter: blur(15px);
                font-family: 'Outfit', sans-serif;
                animation: fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .demo-modal {
                position: fixed;
                top: 0; left: 0; right: 0; bottom: 0;
                background: rgba(4, 6, 12, 0.95);
                backdrop-filter: blur(15px);
                z-index: 999990;
                display: none;
                justify-content: center;
                align-items: center;
                padding: 2rem;
            }
            .live-active-feature {
                color: var(--accent) !important;
                font-weight: 700;
                text-shadow: 0 0 8px var(--accent-glow);
            }
            .live-check {
                color: #4CAF50 !important;
            }
            @keyframes loadingBar {
                0% { left: -100%; }
                100% { left: 0; }
            }
            .hd-theater-mode {
                max-width: 1200px !important;
                height: 600px !important;
                border: 2px solid var(--accent) !important;
                box-shadow: 0 0 50px rgba(0, 240, 255, 0.25) !important;
            }
            .hd-theater-mode #simulated-browser-body {
                padding: 3rem !important;
            }
            .hd-theater-mode #demo-captions-box {
                font-size: 1.15rem !important;
                padding: 0.85rem 1.5rem !important;
            }
            .highlight-border {
                border: 2px solid var(--accent) !important;
                box-shadow: 0 0 15px var(--accent-glow) !important;
                animation: pulseBorder 1.5s infinite;
            }
            @keyframes pulseBorder {
                0% { box-shadow: 0 0 5px var(--accent-glow); }
                50% { box-shadow: 0 0 20px var(--accent); }
                100% { box-shadow: 0 0 5px var(--accent-glow); }
            }
            .particle-dot {
                position: absolute;
                width: 3px;
                height: 3px;
                background: var(--accent);
                border-radius: 50%;
                opacity: 0.3;
                animation: floatUp 3s infinite linear;
            }
            @keyframes floatUp {
                0% { transform: translateY(100%) translateX(0); opacity: 0; }
                50% { opacity: 0.6; }
                100% { transform: translateY(-100%) translateX(10px); opacity: 0; }
            }
            .simulated-cursor {
                position: absolute;
                width: 20px;
                height: 20px;
                background: none;
                border: none;
                z-index: 1000;
                pointer-events: none;
                transition: all 1.2s cubic-bezier(0.25, 1, 0.5, 1);
            }
            .exit-close-btn {
                position: absolute;
                right: 1.25rem;
                top: 1.25rem;
                background: none;
                border: none;
                color: rgba(255,255,255,0.7);
                font-size: 1.35rem;
                cursor: pointer;
                z-index: 10000;
                transition: color 0.2s;
            }
            .exit-close-btn:hover {
                color: #FF3366 !important;
            }
        `;
        document.head.appendChild(style);
    }

    // 2. Multi-lingual Subtitles Dictionary (Hinglish/English/Hindi)
    const demoSubtitles = {
        'en': [
            { start: 0, end: 8, text: "Imagine you want to sell your car today. But you don't know its real market value. Let's see how KARMANI AI CAR VALUATORS solves this problem." },
            { start: 8, end: 18, text: "Namaste! Welcome to KARMANI AI CAR VALUATORS - your futuristic AI-powered vehicle intelligence dashboard." },
            { start: 18, end: 35, text: "Most platforms give you generic pricing, but our system connects to a real Machine Learning backend trained on over sixty thousand Indian car configurations." },
            { start: 35, end: 50, text: "Let's value a car. We select Maruti Suzuki, choose the Swift model, pick the LXi variant, and enter twenty-five thousand kilometers driven." },
            { start: 50, end: 60, text: "We also provide detailed parameters like engine condition, mechanical history, tire conditions, and battery scores." },
            { start: 60, end: 70, text: "Our Random Forest Regressor fits these parameters instantly, matching base showroom listings in under a second." },
            { start: 70, end: 95, text: "And look at this: a comprehensive report card showing fair price limits, confidence indicators, and detailed depreciation curves." },
            { start: 95, end: 105, text: "You can download the professional PDF certificate or bookmark this report to your profile dashboard." },
            { start: 105, end: 120, text: "Welcome to My Garage. Track your active fleet, PUC expiries, battery replacements, and next service alerts in one clean dashboard." },
            { start: 120, end: 135, text: "Want to see how your car matches up against other models? Our Compare module pairs any two variants side-by-side." },
            { start: 135, end: 150, text: "Explore Market Intelligence. Our geospatial heatmap tells you which state has the highest demand and where to get the best arbitrage value." },
            { start: 150, end: 165, text: "Bookmark favorites, update odometer logs, and analyze depreciation analytics in your personal workspace." },
            { start: 165, end: 180, text: "Even configure user options in your account profile setup." },
            { start: 180, end: 195, text: "For administrators, a complete dashboard panel secures control of listings, system logs, and registered users." },
            { start: 195, end: 200, text: "Now it's your turn. Appraise your first vehicle or take the interactive website tour today!" }
        ],
        'hi': [
            { start: 0, end: 8, text: "मान लीजिए कि आप आज अपनी कार बेचना चाहते हैं। लेकिन आपको उसका सही मूल्य नहीं पता। आइए देखें कि KARMANI AI CAR VALUATORS इस समस्या को कैसे हल करता है।" },
            { start: 8, end: 18, text: "नमस्ते! KARMANI AI CAR VALUATORS में आपका स्वागत है - आपका भविष्य का एआई वाहन इंटेलिजेंस डैशबोर्ड।" },
            { start: 18, end: 35, text: "अधिकतर प्लेटफॉर्म्स सामान्य मूल्य देते हैं, लेकिन हमारा सिस्टम असली मशीन लर्निंग मॉडल से जुड़ा है जो 60,000+ भारतीय कार डेटा पर प्रशिक्षित है।" },
            { start: 35, end: 50, text: "आइए एक कार का मूल्यांकन करें। हम ब्रांड, मॉडल और वेरिएंट चुनकर उसका ओडोमीटर रीडिंग डालते हैं।" },
            { start: 50, end: 60, text: "हम इंजन की स्थिति, यांत्रिक इतिहास, टायर और बैटरी की स्थिति जैसे विस्तृत विवरण भी दर्ज करते हैं।" },
            { start: 60, end: 70, text: "हमारा न्यूरल रिग्रेसर इन मापदंडों का तुरंत विश्लेषण करता है और एक सेकंड से भी कम समय में शोरूम सूची से मिलान करता है।" },
            { start: 70, end: 95, text: "और देखिए: एक व्यापक रिपोर्ट कार्ड जिसमें उचित मूल्य सीमा, आत्मविश्वास स्तर और विस्तृत मूल्यह्रास वक्र शामिल हैं।" },
            { start: 95, end: 105, text: "आप पेशेवर पीडीएफ प्रमाण पत्र डाउनलोड कर सकते हैं या इस रिपोर्ट को अपने प्रोफ़ाइल डैशबोर्ड में सहेज सकते हैं।" },
            { start: 105, end: 120, text: "माई गैराज में आपका स्वागत है। अपने वाहनों को ट्रैक करें, पीयूसी और सेवा समाप्ति अलर्ट एक ही स्थान पर प्राप्त करें।" },
            { start: 120, end: 135, text: "क्या आप देखना चाहते हैं कि आपकी कार अन्य मॉडलों के मुकाबले कैसी है? हमारा तुलना मॉड्यूल किसी भी दो संस्करणों का मिलान करता है।" },
            { start: 135, end: 150, text: "मार्केट इंटेलिजेंस देखें। हमारा हीटमैप बताता है कि किस राज्य में सबसे अधिक मांग है और सर्वोत्तम मूल्य कहाँ मिलेगा।" },
            { start: 150, end: 165, text: "पसंदीदा वाहनों को सहेजें, ओडोमीटर लॉग अपडेट करें और अपने व्यक्तिगत कार्यक्षेत्र में मूल्यह्रास का विश्लेषण करें।" },
            { start: 165, end: 180, text: "अपनी प्रोफ़ाइल सेटिंग्स में खाता विवरण और प्राथमिकताओं को प्रबंधित करें।" },
            { start: 180, end: 195, text: "प्रशासक पोर्टल के माध्यम से पंजीकृत उपयोगकर्ताओं और लॉग फाइलों को आसानी से ऑडिट करें।" },
            { start: 195, end: 200, text: "अब आपकी बारी है। आज ही अपने वाहन का मूल्यांकन करें या वेबसाइट का दौरा करें!" }
        ],
        'mix': [
            { start: 0, end: 8, text: "Imagine karein ki aapko aaj apni car sell karni hai. But aapko uski true market value nahi pata. Let's see how KARMANI AI CAR VALUATORS solves this." },
            { start: 8, end: 18, text: "Namaste! Welcome to KARMANI AI CAR VALUATORS - aapka futuristic AI vehicle intelligence dashboard." },
            { start: 18, end: 35, text: "Doosre platforms generic price dete hain, par hamara ML model sixty thousand se zyada Indian car metrics par trained hai." },
            { start: 35, end: 50, text: "Chaliye gaadi value karte hain. Maruti Suzuki select karein, Swift model choose karein, aur kilometers input karein." },
            { start: 50, end: 60, text: "Hum detailed parameters jaise engine health, gearbox, aur service records bhi filter karte hain." },
            { start: 60, end: 70, text: "Hamara model ek second se kam time mein price predict kar deta hai." },
            { start: 70, end: 95, text: "Aur dekhiye: yahan complete report card milta hai, with depreciation curves aur deal ratings." },
            { start: 95, end: 105, text: "Aap instant PDF certificate print kar sakte hain ya report ko bookmark kar sakte hain." },
            { start: 105, end: 120, text: "Welcome to My Garage! Apni fleet manage karein, insurance aur PUC expiry alerts monitor karein." },
            { start: 120, end: 135, text: "Do cars ko side-by-side compare karein unki specs, health, aur value ke sath." },
            { start: 135, end: 150, text: "Market Intelligence explore karein. Hum batayenge ki best resale value kis state mein milegi." },
            { start: 150, end: 165, text: "Apni favorites watchlist save karein aur dashboard analytics check karein." },
            { start: 165, end: 180, text: "Profile section se account configurations aur preferences set karein." },
            { start: 180, end: 195, text: "Admin system stats audit kar sakte hain aur user list control kar sakte hain." },
            { start: 195, end: 200, text: "Aapki car value karne ka time aa gaya hai. Let's get started!" }
        ]
    };

    // 3. Floating Tooltips Timeline
    const tooltipsTimeline = [
        { time: 10, text: "👋 Complete Website Demo will play now." },
        { time: 35, text: "💡 Click 'Car Valuation' to appraise your first vehicle." },
        { time: 75, text: "📊 Check AI scores and download dynamic PDF certificates." },
        { time: 110, text: "🚗 Garage allows storing and monitoring unlimited fleet alerts." },
        { time: 125, text: "⚖️ Compare two cars side-by-side to find resale differentials." },
        { time: 140, text: "🗺️ Explore Market Intelligence to discover regional arbitrages." }
    ];

    // 4. Chapter Navigation definition
    const chapters = [
        { time: 0, label: "Welcome" },
        { time: 15, label: "Homepage" },
        { time: 35, label: "Car Valuation" },
        { time: 60, label: "AI Processing" },
        { time: 70, label: "AI Report" },
        { time: 95, label: "Dashboard" },
        { time: 105, label: "My Garage" },
        { time: 120, label: "Compare Cars" },
        { time: 135, label: "Market Intelligence" },
        { time: 150, label: "Favorites" },
        { time: 165, label: "Profile" },
        { time: 180, label: "Admin Panel" },
        { time: 195, label: "Thank You" }
    ];

    // 5. Injected Onboarding Elements (Tour Overlay)
    const overlay = document.createElement('div');
    overlay.id = 'tour-overlay';
    document.body.appendChild(overlay);

    // FTUE Welcome Tour Popup
    const tourPromptChoice = localStorage.getItem('karmani_tour_choice');
    if (!tourPromptChoice) {
        showTourWelcomePrompt();
    }

    // Override existing Watch Demo Button click handler
    const demoBtn = document.getElementById('demo-btn');
    if (demoBtn) {
        // Clone node to clear old connection listeners
        const newDemoBtn = demoBtn.cloneNode(true);
        demoBtn.parentNode.replaceChild(newDemoBtn, demoBtn);
        newDemoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openDemoPlayerModal();
        });
    }

    // A. Tour Welcome Alert Box
    function showTourWelcomePrompt() {
        const welcomeBox = document.createElement('div');
        welcomeBox.setAttribute('style', 'position:fixed; bottom:2.5rem; left:2.5rem; background:rgba(10,15,30,0.95); border:1px solid rgba(0,240,255,0.2); border-radius:12px; padding:1.5rem; width:340px; box-shadow:0 15px 35px rgba(0,0,0,0.5); backdrop-filter:blur(15px); z-index:999999; text-align:left; font-family:\'Outfit\';');
        welcomeBox.innerHTML = `
            <h4 style="color:#FFF; margin:0 0 0.5rem 0; font-size:1.1rem; font-weight:700;">👋 Welcome to KARMANI AI CAR VALUATORS!</h4>
            <p style="color:var(--text-gray); font-size:0.85rem; margin:0 0 1.25rem 0; line-height:1.5;">Would you like a quick interactive website tour to understand the platform features?</p>
            <div style="display:flex; gap:0.5rem;">
                <button id="ftue-yes" class="btn-submit-valuation" style="font-size:0.75rem; padding:0.45rem 1rem; border-radius:6px;">Start Tour</button>
                <button id="ftue-later" class="btn-result-reset" style="font-size:0.75rem; padding:0.45rem 1rem; border-radius:6px;">Later</button>
                <button id="ftue-never" style="background:none; border:none; color:rgba(255,255,255,0.4); font-size:0.725rem; cursor:pointer;">Never</button>
            </div>
        `;
        document.body.appendChild(welcomeBox);

        document.getElementById('ftue-yes').addEventListener('click', () => {
            welcomeBox.remove();
            startGuidedTour();
        });
        document.getElementById('ftue-later').addEventListener('click', () => {
            welcomeBox.remove();
        });
        document.getElementById('ftue-never').addEventListener('click', () => {
            localStorage.setItem('karmani_tour_choice', 'never');
            welcomeBox.remove();
        });
    }

    // B. Interactive Guided Tour Controller (9 Steps)
    let currentTourStep = 0;
    const tourSteps = [
        { element: 'navbar', title: "1. Navigation Center", desc: "Access Car Valuation, Compare Cars, and the India Market heat map instantly." },
        { element: 'demo-btn', title: "2. Watch Demo Video", desc: "Click here anytime to watch the complete video overview in English/Hindi/Mix." },
        { element: 'quick-brand', title: "3. Quick Valuation Filter", desc: "Select brand, model, and year for a rapid pre-owned base index check." },
        { element: 'nav-menu', title: "4. Digital Garage Dashboard", desc: "Access user profile tools to manage and inspect owned vehicle alerts." },
        { element: 'navbar', title: "5. Compare Cars", desc: "Click 'Compare Cars' to analyze technical attributes and depreciation rates side-by-side." },
        { element: 'navbar', title: "6. Market Intelligence", desc: "Open 'Market Intelligence' to view regional sales trends and inter-state arbitrages." },
        { element: 'navbar', title: "7. Favorites List", desc: "Bookmarks let you track target models and review valuation indicators later." },
        { element: 'navbar', title: "8. User Profile settings", desc: "Configure settings, inspect login metadata, or log out of your session." },
        { element: 'demo-btn', title: "9. User Guide PDF", desc: "Click here to trigger download of our PDF onboarding documentation. Welcome aboard!" }
    ];

    function startGuidedTour() {
        currentTourStep = 0;
        overlay.style.display = 'block';
        showTourStep(0);
    }

    function showTourStep(index) {
        // Clear previous highlights
        document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'));
        const oldPopover = document.getElementById('tour-popover-box');
        if (oldPopover) oldPopover.remove();

        if (index >= tourSteps.length) {
            overlay.style.display = 'none';
            alert("Guided Tour successfully completed!");
            return;
        }

        currentTourStep = index;
        const step = tourSteps[index];
        const target = document.getElementById(step.element) || document.querySelector('.' + step.element);
        
        let targetRect = { top: window.innerHeight / 2 - 100, left: window.innerWidth / 2 - 160, width: 320, height: 200 };
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            target.classList.add('tour-highlight');
            targetRect = target.getBoundingClientRect();
        }

        const popover = document.createElement('div');
        popover.id = 'tour-popover-box';
        popover.className = 'tour-popover';
        
        // Calculate popover positioning
        const popTop = targetRect.bottom + window.scrollY + 12;
        const popLeft = Math.max(12, Math.min(window.innerWidth - 340, targetRect.left + window.scrollX));
        
        popover.setAttribute('style', `top:${popTop}px; left:${popLeft}px; position:absolute;`);
        popover.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                <strong style="color:var(--accent); font-size:0.9rem;">${step.title}</strong>
                <span style="color:var(--text-gray); font-size:0.75rem;">${index + 1} / ${tourSteps.length}</span>
            </div>
            <p style="color:#FFF; font-size:0.85rem; margin:0 0 1.25rem 0; line-height:1.5;">${step.desc}</p>
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <button id="tour-skip" style="background:none; border:none; color:rgba(255,255,255,0.4); font-size:0.75rem; cursor:pointer;">Skip</button>
                <div style="display:flex; gap:0.4rem;">
                    ${index > 0 ? '<button id="tour-prev" class="btn-result-reset" style="font-size:0.7rem; padding:0.35rem 0.75rem; border-radius:4px;">Back</button>' : ''}
                    <button id="tour-next" class="btn-submit-valuation" style="font-size:0.7rem; padding:0.35rem 0.75rem; border-radius:4px;">${index === tourSteps.length - 1 ? 'Finish' : 'Next'}</button>
                </div>
            </div>
        `;
        document.body.appendChild(popover);

        document.getElementById('tour-next').addEventListener('click', () => {
            showTourStep(index + 1);
        });
        if (index > 0) {
            document.getElementById('tour-prev').addEventListener('click', () => {
                showTourStep(index - 1);
            });
        }
        document.getElementById('tour-skip').addEventListener('click', () => {
            document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'));
            popover.remove();
            overlay.style.display = 'none';
        });
    }

    // C. Video Player Modal overlay Injection
    function openDemoPlayerModal() {
        if (document.getElementById('demo-player-modal')) {
            document.getElementById('demo-player-modal').style.display = 'flex';
            document.getElementById('demo-exit-confirm').style.display    = 'none';
            document.getElementById('demo-finish-overlay').style.display  = 'none';
            document.getElementById('demo-welcome-screen').style.display  = 'flex';
            const saved = localStorage.getItem('demo_watched_progress');
            if (saved) demoController.jump(parseInt(saved));
            return;
        }

        /* ─── inject modal HTML ─────────────────────────────────────── */
        const modal = document.createElement('div');
        modal.id        = 'demo-player-modal';
        modal.className = 'demo-modal';
        modal.innerHTML = `
            <style>
                .demo-player-grid{display:grid;grid-template-columns:1.6fr 0.9fr;height:480px;align-items:stretch;transition:all .3s}
                .mode-theater{max-width:1200px!important;width:95vw!important;border:2px solid var(--accent)!important;box-shadow:0 0 50px rgba(0,240,255,.25)!important}
                .mode-theater .demo-player-grid{height:600px!important}
                .mode-hd{width:1920px!important;height:1080px!important;max-width:95vw!important;max-height:95vh!important;aspect-ratio:16/9!important;border:2px solid var(--accent)!important}
                .mode-hd .demo-player-grid{height:calc(100% - 65px)!important}
                .mode-cinema{border-color:var(--accent)!important;box-shadow:0 0 100px rgba(0,240,255,.45)!important}
                .mode-cinema #demo-chapters-list,.mode-cinema #demo-live-checklist,.mode-cinema .demo-chapter-btn,.mode-cinema strong{opacity:.3;transition:opacity .3s}
                .mode-cinema #demo-chapters-list:hover,.mode-cinema #demo-live-checklist:hover,.mode-cinema .demo-chapter-btn:hover{opacity:.9}
                #demo-player-modal:fullscreen{background:#04060c!important;display:flex!important;justify-content:center!important;align-items:center!important}
                #demo-player-modal:fullscreen>div{max-width:100%!important;max-height:100%!important;width:100vw!important;height:100vh!important;border-radius:0!important;border:none!important}
                #demo-player-modal:fullscreen .demo-player-grid{height:calc(100vh - 65px)!important}
                #ctrl-quality-menu::-webkit-scrollbar{width:4px}
                #ctrl-quality-menu::-webkit-scrollbar-thumb{background:rgba(0,240,255,.3);border-radius:2px}
            </style>

            <div style="background:rgba(10,15,30,.95);border:1px solid rgba(255,255,255,.08);border-radius:18px;width:100%;max-width:880px;box-shadow:0 25px 55px rgba(0,0,0,.7);display:flex;flex-direction:column;overflow:visible;position:relative;font-family:'Outfit';transition:all .3s">

                <button id="demo-modal-close" class="exit-close-btn" title="Exit"><i class="fa-solid fa-xmark"></i></button>

                <!-- Exit confirm -->
                <div id="demo-exit-confirm" style="position:absolute;inset:0;background:rgba(6,11,25,.98);z-index:40;display:none;flex-direction:column;justify-content:center;align-items:center;padding:2rem;font-family:'Outfit'">
                    <i class="fa-solid fa-triangle-exclamation" style="font-size:3rem;color:#FF3366;margin-bottom:1.25rem;animation:pulse 1.5s infinite"></i>
                    <h3 style="color:#FFF;font-size:1.6rem;margin:0 0 .5rem;font-weight:800">Exit Demo?</h3>
                    <p style="color:var(--text-gray);font-size:.9rem;margin-bottom:2rem;text-align:center;max-width:320px">Your position will be saved.</p>
                    <div style="display:flex;gap:1.25rem">
                        <button id="btn-confirm-continue" class="btn-submit-valuation" style="padding:.85rem 1.75rem;border-radius:8px;font-weight:700"><i class="fa-solid fa-play"></i> Continue</button>
                        <button id="btn-confirm-exit"     class="btn-result-reset"     style="padding:.85rem 1.75rem;border-radius:8px;border-color:#FF3366;color:#FF3366">Exit Demo</button>
                    </div>
                </div>

                <!-- Finish overlay -->
                <div id="demo-finish-overlay" style="position:absolute;inset:0;background:rgba(6,11,25,.98);z-index:50;display:none;flex-direction:column;justify-content:center;align-items:center;padding:2rem;font-family:'Outfit';text-align:center">
                    <i class="fa-solid fa-trophy" style="font-size:3.5rem;color:#FFD700;margin-bottom:1.25rem;animation:pulse 1.5s infinite"></i>
                    <h3 style="color:#FFF;font-size:1.8rem;margin:0 0 .5rem;font-weight:800">Congratulations!</h3>
                    <p style="color:var(--text-gray);font-size:.95rem;margin-bottom:2rem;max-width:340px">You have completed the KARMANI AI CAR VALUATORS platform walkthrough.</p>
                    <div style="display:flex;flex-direction:column;gap:.75rem;width:100%;max-width:280px;margin:0 auto">
                        <button id="btn-finish-valuation" class="btn-submit-valuation" style="padding:.75rem;border-radius:8px;font-weight:700"><i class="fa-solid fa-calculator"></i> Start Valuation</button>
                        <button id="btn-finish-replay"    class="btn-result-reset"     style="padding:.75rem;border-radius:8px"><i class="fa-solid fa-rotate-left"></i> Watch Again</button>
                        <button id="btn-finish-close"     class="btn-result-reset"     style="padding:.75rem;border-radius:8px;border-color:#FF3366;color:#FF3366"><i class="fa-solid fa-xmark"></i> Close Demo</button>
                    </div>
                </div>

                <!-- Intro loader -->
                <div id="demo-intro-overlay" style="position:absolute;inset:0;background:#040714;z-index:30;display:none;flex-direction:column;justify-content:center;align-items:center;padding:3rem;font-family:'Outfit'">
                    <div style="width:80px;height:80px;border-radius:50%;background:rgba(0,240,255,.05);border:2px solid var(--accent);display:flex;justify-content:center;align-items:center;margin-bottom:1.5rem;box-shadow:0 0 30px rgba(0,240,255,.2);animation:pulse 1.5s infinite">
                        <i class="fa-solid fa-wand-magic-sparkles" style="color:var(--accent);font-size:2.2rem"></i>
                    </div>
                    <h2 style="color:#FFF;font-size:1.85rem;font-weight:800;margin:0 0 .35rem;letter-spacing:.02em">KARMANI AI CAR VALUATORS</h2>
                    <p style="color:var(--accent);font-size:.9rem;margin:0 0 2rem;letter-spacing:.05em;font-weight:600">AI POWERED VEHICLE INTELLIGENCE</p>
                    <div style="width:180px;height:4px;background:rgba(255,255,255,.05);border-radius:2px;overflow:hidden;position:relative">
                        <div style="width:100%;height:100%;background:var(--accent);position:absolute;left:-100%;animation:loadingBar 3s linear forwards"></div>
                    </div>
                </div>

                <!-- Welcome screen -->
                <div id="demo-welcome-screen" style="position:absolute;inset:0;background:rgba(6,11,25,.96);z-index:20;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:3rem">
                    <i class="fa-solid fa-film" style="font-size:3.5rem;color:var(--accent);margin-bottom:1.5rem"></i>
                    <h2 style="color:#FFF;font-size:1.85rem;margin:0 0 .5rem;font-weight:800">🎬 Welcome to KARMANI AI CAR VALUATORS Demo</h2>
                    <p style="color:var(--text-gray);font-size:.95rem;max-width:420px;text-align:center;line-height:1.6;margin-bottom:2rem">Understand the complete website in less than 3 minutes. This demo explains every feature with professional narration.</p>
                    <div style="display:flex;gap:1rem">
                        <button id="btn-start-demo" class="btn-submit-valuation" style="padding:.85rem 2rem;border-radius:8px"><i class="fa-solid fa-play"></i> Start Demo</button>
                        <button id="btn-skip-demo"  class="btn-result-reset"     style="padding:.85rem 2rem;border-radius:8px">Skip Tour</button>
                    </div>
                </div>

                <!-- Main grid -->
                <div class="demo-player-grid">

                    <!-- LEFT: player canvas -->
                    <div style="background:#02050b;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">

                        <div id="demo-floating-tooltip" style="position:absolute;top:3.5rem;left:1rem;right:1rem;background:rgba(0,240,255,.12);border:1px solid rgba(0,240,255,.3);color:#FFF;padding:.6rem 1rem;border-radius:8px;font-size:.8rem;z-index:5;display:none;animation:fadeInUp .3s"></div>

                        <div style="flex:1;display:flex;justify-content:center;align-items:stretch;position:relative;background:#000">
                            <video id="demo-html5-video" src="/static/videos/website_demo.mp4" style="width:100%;height:100%;object-fit:contain;display:none"></video>

                            <div id="demo-placeholder-screen" style="position:absolute;inset:0;display:flex;flex-direction:column;background:#040714;overflow:hidden">
                                <div style="background:rgba(255,255,255,.03);border-bottom:1px solid rgba(255,255,255,.06);padding:.45rem 1rem;display:flex;align-items:center;gap:.55rem">
                                    <div style="display:flex;gap:.35rem">
                                        <span style="width:7px;height:7px;border-radius:50%;background:#FF5F56"></span>
                                        <span style="width:7px;height:7px;border-radius:50%;background:#FFBD2E"></span>
                                        <span style="width:7px;height:7px;border-radius:50%;background:#27C93F"></span>
                                    </div>
                                    <div id="simulated-url-bar" style="background:rgba(255,255,255,.05);border-radius:4px;font-size:.65rem;color:rgba(255,255,255,.5);padding:.15rem 1.5rem;flex:1;font-family:monospace;user-select:none;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">https://karmanivaluation.in</div>
                                </div>
                                <div id="simulated-browser-body" style="flex:1;position:relative;overflow:hidden;display:flex;justify-content:center;align-items:center;padding:1.5rem;font-family:'Outfit',sans-serif"></div>
                                <div id="simulated-cursor" class="simulated-cursor" style="left:50%;top:50%;display:none">
                                    <svg width="20" height="20" viewBox="0 0 20 20" style="fill:#FFF;stroke:#000;stroke-width:1.5;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5))"><polygon points="0,0 15,10 9,11 13,17 11,18 7,12 5,14"/></svg>
                                </div>
                            </div>

                            <div id="demo-captions-box" style="position:absolute;bottom:1.5rem;left:1rem;right:1rem;background:rgba(0,0,0,.85);border:1px solid rgba(255,255,255,.08);backdrop-filter:blur(10px);padding:.65rem 1.25rem;border-radius:8px;font-size:.85rem;color:#FFF;line-height:1.5;pointer-events:none;z-index:8;text-align:center;min-height:2.5rem;transition:all .2s"></div>
                        </div>

                        <!-- Controls bar -->
                        <div style="background:rgba(10,15,30,.95);border-top:1px solid rgba(255,255,255,.06);padding:.75rem 1rem;display:flex;flex-direction:column;gap:.55rem;z-index:10">
                            <div style="display:flex;align-items:center;gap:.55rem">
                                <input type="range" id="demo-seekbar" min="0" max="200" value="0" style="flex:1;height:4px;border-radius:2px;accent-color:var(--accent);cursor:pointer">
                                <span id="demo-timestamp" style="font-size:.725rem;color:var(--text-gray);font-family:monospace;min-width:70px">00:00 / 03:20</span>
                            </div>
                            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.55rem">
                                <div style="display:flex;align-items:center;gap:.65rem">
                                    <button id="ctrl-prev-ch"   style="background:none;border:none;color:#FFF;cursor:pointer;font-size:.85rem" title="Prev Chapter"><i class="fa-solid fa-backward-step"></i></button>
                                    <button id="ctrl-back-10"   style="background:none;border:none;color:#FFF;cursor:pointer;font-size:.85rem" title="−10s"><i class="fa-solid fa-backward"></i></button>
                                    <button id="ctrl-play"      style="background:none;border:none;color:#FFF;cursor:pointer;font-size:1.15rem" title="Play/Pause"><i class="fa-solid fa-play"></i></button>
                                    <button id="ctrl-fwd-10"    style="background:none;border:none;color:#FFF;cursor:pointer;font-size:.85rem" title="+10s"><i class="fa-solid fa-forward"></i></button>
                                    <button id="ctrl-next-ch"   style="background:none;border:none;color:#FFF;cursor:pointer;font-size:.85rem" title="Next Chapter"><i class="fa-solid fa-forward-step"></i></button>
                                    <button id="ctrl-replay"    style="background:none;border:none;color:#FFF;cursor:pointer;font-size:.85rem" title="Restart"><i class="fa-solid fa-rotate-left"></i></button>
                                    <button id="ctrl-skip-intro" style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:4px;color:#FFF;font-size:.65rem;padding:.15rem .45rem;cursor:pointer">Skip Intro</button>
                                </div>
                                <div style="display:flex;align-items:center;gap:.65rem">
                                    <button id="ctrl-mute" style="background:none;border:none;color:#FFF;cursor:pointer;font-size:.9rem" title="Mute"><i class="fa-solid fa-volume-high"></i></button>
                                    <input type="range" id="ctrl-vol-slider" min="0" max="100" value="80" style="width:50px;height:3px;accent-color:var(--accent);cursor:pointer">
                                    <select id="ctrl-speed" style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:4px;color:#FFF;font-size:.75rem;padding:.15rem .35rem;cursor:pointer;outline:none;font-family:'Outfit'" title="Speed">
                                        <option value="0.25">0.25x</option><option value="0.5">0.5x</option>
                                        <option value="0.75">0.75x</option><option value="1.0" selected>1.0x</option>
                                        <option value="1.25">1.25x</option><option value="1.5">1.5x</option>
                                        <option value="1.75">1.75x</option><option value="2.0">2.0x</option>
                                    </select>
                                    <select id="ctrl-lang" style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:4px;color:#FFF;font-size:.75rem;padding:.15rem .35rem;cursor:pointer;outline:none;font-family:'Outfit'">
                                        <option value="en">English</option><option value="hi">Hindi</option><option value="mix">Hinglish</option>
                                    </select>
                                    <div style="position:relative;display:inline-block;z-index:1000">
                                        <button id="ctrl-quality-btn" style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:4px;color:#FFF;font-size:.75rem;padding:.15rem .35rem;cursor:pointer;outline:none;font-family:'Outfit';display:flex;align-items:center;gap:.25rem">
                                            <span>Small Window</span><i class="fa-solid fa-chevron-up" style="font-size:.55rem"></i>
                                        </button>
                                        <div id="ctrl-quality-menu" style="display:none;position:absolute;bottom:125%;right:0;background:rgba(10,15,30,.98);border:1px solid rgba(255,255,255,.12);border-radius:6px;box-shadow:0 10px 25px rgba(0,0,0,.6);min-width:140px;max-height:180px;overflow-y:auto;z-index:1001;scrollbar-width:thin">
                                            <div data-val="small"      style="padding:.45rem .75rem;font-size:.75rem;color:#FFF;cursor:pointer">Small Window</div>
                                            <div data-val="theater"    style="padding:.45rem .75rem;font-size:.75rem;color:#FFF;cursor:pointer">Theater Mode</div>
                                            <div data-val="fullscreen" style="padding:.45rem .75rem;font-size:.75rem;color:#FFF;cursor:pointer">Full Screen</div>
                                            <div data-val="hd"         style="padding:.45rem .75rem;font-size:.75rem;color:#FFF;cursor:pointer">HD Preview</div>
                                            <div data-val="cinema"     style="padding:.45rem .75rem;font-size:.75rem;color:#FFF;cursor:pointer">Cinema Mode</div>
                                        </div>
                                    </div>
                                    <button id="ctrl-theater"    style="background:none;border:none;color:#FFF;cursor:pointer;font-size:.85rem" title="Theater"><i class="fa-solid fa-film"></i></button>
                                    <button id="ctrl-pip"        style="background:none;border:none;color:#FFF;cursor:pointer;font-size:.85rem" title="PiP"><i class="fa-solid fa-clone"></i></button>
                                    <button id="ctrl-fullscreen" style="background:none;border:none;color:#FFF;cursor:pointer;font-size:.85rem" title="Fullscreen"><i class="fa-solid fa-expand"></i></button>
                                    <button id="ctrl-exit"       style="background:none;border:none;color:#FF3366;cursor:pointer;font-size:.85rem" title="Exit"><i class="fa-solid fa-power-off"></i></button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- RIGHT: chapters & checklist -->
                    <div style="background:rgba(6,11,25,.98);border-left:1px solid rgba(255,255,255,.05);padding:1.25rem;display:flex;flex-direction:column;gap:1.25rem;overflow-y:auto">
                        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,.04);padding-bottom:.85rem">
                            <strong style="color:#FFF;font-size:.9rem">Chapters</strong>
                            <a href="/download-user-guide" class="btn-result-pdf" style="font-size:.7rem;padding:.35rem .65rem;border-radius:4px;text-decoration:none"><i class="fa-solid fa-file-pdf"></i> Guide PDF</a>
                        </div>
                        <div id="demo-chapters-list" style="display:flex;flex-direction:column;gap:.5rem;flex:1;overflow-y:auto;max-height:220px;scrollbar-width:none"></div>
                        <div style="border-top:1px solid rgba(255,255,255,.04);padding-top:1rem">
                            <strong style="color:#FFF;font-size:.85rem;display:block;margin-bottom:.75rem"><i class="fa-solid fa-list-check" style="color:var(--accent)"></i> Feature Telemetry</strong>
                            <div id="demo-live-checklist" style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;font-size:.725rem;color:var(--text-gray)">
                                <div data-feat="0" style="display:flex;gap:.25rem;align-items:center"><i class="fa-solid fa-circle-check"></i> Homepage</div>
                                <div data-feat="1" style="display:flex;gap:.25rem;align-items:center"><i class="fa-solid fa-circle-check"></i> Valuation</div>
                                <div data-feat="2" style="display:flex;gap:.25rem;align-items:center"><i class="fa-solid fa-circle-check"></i> Reports</div>
                                <div data-feat="3" style="display:flex;gap:.25rem;align-items:center"><i class="fa-solid fa-circle-check"></i> Dashboard</div>
                                <div data-feat="4" style="display:flex;gap:.25rem;align-items:center"><i class="fa-solid fa-circle-check"></i> Garage</div>
                                <div data-feat="5" style="display:flex;gap:.25rem;align-items:center"><i class="fa-solid fa-circle-check"></i> Compare</div>
                                <div data-feat="6" style="display:flex;gap:.25rem;align-items:center"><i class="fa-solid fa-circle-check"></i> Map</div>
                                <div data-feat="7" style="display:flex;gap:.25rem;align-items:center"><i class="fa-solid fa-circle-check"></i> Favourites</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        /* ─── element refs ──────────────────────────────────────────── */
        const closeBtn       = document.getElementById('demo-modal-close');
        const welcomeScreen  = document.getElementById('demo-welcome-screen');
        const startDemoBtn   = document.getElementById('btn-start-demo');
        const skipDemoBtn    = document.getElementById('btn-skip-demo');
        const video          = document.getElementById('demo-html5-video');
        const placeholder    = document.getElementById('demo-placeholder-screen');
        const playBtn        = document.getElementById('ctrl-play');
        const muteBtn        = document.getElementById('ctrl-mute');
        const langSel        = document.getElementById('ctrl-lang');
        const speedSel       = document.getElementById('ctrl-speed');
        const seekbar        = document.getElementById('demo-seekbar');
        const timestamp      = document.getElementById('demo-timestamp');
        const captionBox     = document.getElementById('demo-captions-box');
        const tooltipBox     = document.getElementById('demo-floating-tooltip');
        const chaptersList   = document.getElementById('demo-chapters-list');
        const checklist      = document.getElementById('demo-live-checklist');
        const simulatedBody  = document.getElementById('simulated-browser-body');
        const simulatedUrl   = document.getElementById('simulated-url-bar');
        const simulatedCursor= document.getElementById('simulated-cursor');
        const volSlider      = document.getElementById('ctrl-vol-slider');
        const modalContainer = modal.querySelector('div');
        const qualityBtn     = document.getElementById('ctrl-quality-btn');
        const qualityMenu    = document.getElementById('ctrl-quality-menu');

        /* ─── shared state ──────────────────────────────────────────── */
        let isMuted         = false;
        let playbackInterval= null;
        let audioCtx        = null;
        let musicNode       = null;
        let currentAudio    = null;   // active HTMLAudioElement (MP3 path)
        let currentUtterance= null;   // active SpeechSynthesisUtterance
        let lastSpokenIndex = -1;     // which subtitle segment is speaking
        let lastSceneName   = '';
        let currentLang     = 'en';   // ← FIXED: was never declared, caused silent failure

        /* ════════════════════════════════════════════════════════════
           AMBIENT MUSIC (Web Audio API synth pad)
        ════════════════════════════════════════════════════════════ */
        function startAmbientPad() {
            try {
                if (!audioCtx) {
                    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                    console.log('Audio Initialized');
                }
                if (musicNode) return;
                console.log('Background Music Started');

                const o1 = audioCtx.createOscillator();
                const o2 = audioCtx.createOscillator();
                const o3 = audioCtx.createOscillator();
                const gain   = audioCtx.createGain();
                const filter = audioCtx.createBiquadFilter();
                o1.type = 'triangle'; o1.frequency.value = 146.83; // D3
                o2.type = 'sine';     o2.frequency.value = 220.00; // A3
                o3.type = 'triangle'; o3.frequency.value = 185.00; // F#3
                filter.type = 'lowpass'; filter.frequency.value = 400;
                const lfo = audioCtx.createOscillator();
                const lfg = audioCtx.createGain();
                lfo.frequency.value = 0.15; lfg.gain.value = 150;
                lfo.connect(lfg); lfg.connect(filter.frequency);
                [o1, o2, o3].forEach(o => o.connect(filter));
                filter.connect(gain); gain.connect(audioCtx.destination);
                gain.gain.setValueAtTime(_padVol(1), audioCtx.currentTime);
                [o1, o2, o3, lfo].forEach(o => o.start());
                musicNode = { o1, o2, o3, lfo, gain };
            } catch(e) { console.warn('Ambient pad error:', e); }
        }

        function _padVol(scale) {
            if (isMuted) return 0;
            return (parseInt(volSlider.value) / 100) * 0.15 * scale;
        }
        function setPadVolume(scale) {
            if (!musicNode || !audioCtx) return;
            musicNode.gain.gain.linearRampToValueAtTime(_padVol(scale), audioCtx.currentTime + 0.3);
        }
        function stopAmbientPad() {
            if (!musicNode) return;
            try { [musicNode.o1, musicNode.o2, musicNode.o3, musicNode.lfo].forEach(o => o.stop()); } catch(_){}
            musicNode = null;
        }

        /* ════════════════════════════════════════════════════════════
           NARRATION ENGINE  — fully rewritten for reliability
        ════════════════════════════════════════════════════════════

          Priority:
            1. HEAD-check MP3 → if 200 OK → play MP3 (Method A)
            2. Otherwise      → SpeechSynthesis TTS (Method B)
            3. If TTS blocked → subtitles-only (silent fallback)

          Key fixes vs previous version:
          • currentLang now correctly declared
          • speechSynth.cancel() only fires when needed
          • No auto-advance inside onend (master interval drives time)
          • Autoplay block caught cleanly, listener attached once
        ════════════════════════════════════════════════════════════ */
        let _autoplayPending = null;  // { text, lang, index }

        function _stopCurrentNarration() {
            if (currentAudio) {
                currentAudio.onended = null;
                currentAudio.onerror = null;
                currentAudio.pause();
                currentAudio = null;
            }
            if (currentUtterance) {
                currentUtterance.onend   = null;
                currentUtterance.onerror = null;
                currentUtterance = null;
            }
            if (window.speechSynthesis && window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
            }
        }

        function _resumeNarrationAfterInteraction() {
            const p = _autoplayPending;
            _autoplayPending = null;
            document.removeEventListener('click',   _resumeNarrationAfterInteraction);
            document.removeEventListener('keydown', _resumeNarrationAfterInteraction);
            if (p) {
                console.log('Playback resumed after user interaction');
                _startNarration(p.text, p.lang, p.index);
            }
        }

        function _playMP3(url, text, lang, index) {
            const audio = new Audio();
            audio.volume       = isMuted ? 0 : 1.0;
            audio.playbackRate = parseFloat(speedSel.value);
            currentAudio       = audio;

            audio.addEventListener('canplaythrough', () => {
                console.log('Audio Source Loaded');
                console.log('MP3 found → playing:', url);
            }, { once: true });

            audio.addEventListener('play', () => {
                console.log('Narration Started (MP3)');
                setPadVolume(0.33);  // duck to ~5% of 15%
                console.log('Background Music Lowered');
            }, { once: true });

            audio.addEventListener('ended', () => {
                console.log('Narration Ended (MP3)');
                setPadVolume(1);
                console.log('Background Music Restored');
                currentAudio = null;
            }, { once: true });

            audio.addEventListener('error', () => {
                console.warn('MP3 playback error, falling back to TTS');
                currentAudio = null;
                _playTTS(text, lang);
            }, { once: true });

            audio.src = url;
            audio.play().catch(err => {
                if (err.name === 'NotAllowedError') {
                    console.log('Autoplay blocked — waiting for user gesture');
                    currentAudio = null;
                    _autoplayPending = { text, lang, index };
                    document.addEventListener('click',   _resumeNarrationAfterInteraction, { once: true });
                    document.addEventListener('keydown', _resumeNarrationAfterInteraction, { once: true });
                } else {
                    console.warn('MP3 play() rejected:', err);
                    currentAudio = null;
                    _playTTS(text, lang);
                }
            });
        }

        function _playTTS(text, lang) {
            if (!window.speechSynthesis) {
                console.warn('SpeechSynthesis not available — subtitles only');
                return;
            }
            // Chrome bug: must cancel before queuing a new utterance
            if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
                window.speechSynthesis.cancel();
            }
            // Small delay after cancel for Chrome stability
            setTimeout(() => {
                const utter = new SpeechSynthesisUtterance(text);
                utter.lang   = lang === 'hi' ? 'hi-IN' : 'en-IN';
                utter.rate   = Math.min(Math.max(parseFloat(speedSel.value), 0.1), 10);
                utter.volume = isMuted ? 0 : 1.0;
                utter.pitch  = 1.0;
                currentUtterance = utter;

                utter.onstart = () => {
                    console.log('Speech Synthesis Started');
                    console.log('Narration Started (TTS)');
                    setPadVolume(0.33);
                    console.log('Background Music Lowered');
                };
                utter.onend = () => {
                    console.log('Speech Synthesis Ended');
                    console.log('Narration Ended (TTS)');
                    setPadVolume(1);
                    console.log('Background Music Restored');
                    currentUtterance = null;
                };
                utter.onerror = (e) => {
                    // 'interrupted' fires on intentional cancel — not a real error
                    if (e.error !== 'interrupted' && e.error !== 'canceled') {
                        console.log('Speech Synthesis Error:', e.error);
                    }
                    setPadVolume(1);
                    currentUtterance = null;
                };

                window.speechSynthesis.speak(utter);
                console.log('Speech Synthesis Started queued for lang:', utter.lang);
            }, 80);
        }

        /**
         * Main entry point called by updateCaptions whenever segment changes.
         * Uses a HEAD request to reliably check MP3 existence before trying to play.
         */
        function _startNarration(text, lang, index) {
            _stopCurrentNarration();
            const mp3Url = `/static/audio/narration_${lang}_${index}.mp3`;
            console.log(`Narration Synchronized — segment ${index}, lang: ${lang}`);

            fetch(mp3Url, { method: 'HEAD' })
                .then(res => {
                    if (res.ok) {
                        _playMP3(mp3Url, text, lang, index);
                    } else {
                        console.log('MP3 missing → using TTS fallback');
                        _playTTS(text, lang);
                    }
                })
                .catch(() => {
                    console.log('MP3 missing (network error) → using TTS fallback');
                    _playTTS(text, lang);
                });
        }

        /* ════════════════════════════════════════════════════════════
           SCREEN MODE
        ════════════════════════════════════════════════════════════ */
        function applyScreenMode(mode) {
            modalContainer.classList.remove('mode-theater', 'mode-hd', 'mode-cinema');
            modalContainer.style.width     = '';
            modalContainer.style.height    = '';
            modalContainer.style.maxWidth  = '880px';
            modalContainer.style.maxHeight = '';
            if (document.fullscreenElement) document.exitFullscreen().catch(()=>{});

            if (mode === 'small')      { modalContainer.style.maxWidth = '900px'; modalContainer.style.width = '100%'; }
            else if (mode === 'theater')    { modalContainer.classList.add('mode-theater'); }
            else if (mode === 'fullscreen') { modal.requestFullscreen && modal.requestFullscreen().catch(()=>{}); }
            else if (mode === 'hd')         { modalContainer.classList.add('mode-hd'); }
            else if (mode === 'cinema')     { modalContainer.classList.add('mode-cinema'); modal.requestFullscreen && modal.requestFullscreen().catch(()=>{}); }
        }

        function togglePiP() {
            if (document.pictureInPictureElement) document.exitPictureInPicture();
            else if (video && video.requestPictureInPicture) video.requestPictureInPicture().catch(()=>{});
        }

        /* ════════════════════════════════════════════════════════════
           BUILD CHAPTER LIST
        ════════════════════════════════════════════════════════════ */
        chaptersList.innerHTML = '';
        chapters.forEach((ch, idx) => {
            const div = document.createElement('div');
            div.className = 'demo-chapter-btn';
            div.style.cssText = 'padding:.4rem .65rem;border-radius:6px;background:rgba(255,255,255,.015);border:1px solid rgba(255,255,255,.03);color:rgba(255,255,255,.7);font-size:.75rem;cursor:pointer;display:flex;justify-content:space-between;';
            const mm = String(Math.floor(ch.time / 60)).padStart(2,'0');
            const ss = String(ch.time % 60).padStart(2,'0');
            div.innerHTML = `<span>${ch.label}</span><span style="font-family:monospace;color:var(--accent)">${mm}:${ss}</span>`;
            div.addEventListener('click', () => demoController.jump(ch.time));
            chaptersList.appendChild(div);
        });

        /* ════════════════════════════════════════════════════════════
           ESC / CLOSE
        ════════════════════════════════════════════════════════════ */
        const escHandler = e => { if (e.key === 'Escape' && modal.style.display === 'flex') { e.preventDefault(); showExitConfirm(); } };
        window.addEventListener('keydown', escHandler);

        function showExitConfirm() { demoController.pause(); document.getElementById('demo-exit-confirm').style.display = 'flex'; }
        function hideExitConfirm() { document.getElementById('demo-exit-confirm').style.display = 'none'; }

        closeBtn.addEventListener('click', showExitConfirm);

        document.getElementById('btn-confirm-continue').addEventListener('click', () => { hideExitConfirm(); demoController.play(); });
        document.getElementById('btn-confirm-exit').addEventListener('click', () => {
            hideExitConfirm();
            _stopCurrentNarration(); stopAmbientPad();
            window.removeEventListener('keydown', escHandler);
            localStorage.setItem('demo_watched_progress', demoController.currentTime);
            modal.style.display = 'none';
        });

        startDemoBtn.addEventListener('click', () => {
            welcomeScreen.style.display = 'none';
            startAmbientPad();
            const intro = document.getElementById('demo-intro-overlay');
            intro.style.display = 'flex';
            setTimeout(() => { intro.style.display = 'none'; demoController.play(); }, 3000);
        });

        skipDemoBtn.addEventListener('click', () => {
            welcomeScreen.style.display = 'none';
            modal.style.display = 'none';
            window.removeEventListener('keydown', escHandler);
            startGuidedTour();
        });

        /* ════════════════════════════════════════════════════════════
           MASTER TIMELINE STATE MACHINE
        ════════════════════════════════════════════════════════════ */
        const demoController = {
            currentTime:  0,
            isPlaying:    false,
            currentLang:  'en',
            sceneActiveTime: 0,

            init() {
                const saved = localStorage.getItem('demo_watched_progress');
                if (saved) { this.currentTime = parseInt(saved); seekbar.value = this.currentTime; }
                const savedLang = localStorage.getItem('demo_language_choice');
                if (savedLang) { this.currentLang = savedLang; currentLang = savedLang; langSel.value = savedLang; }
                lastSpokenIndex = -1;
                this.update();
            },

            getCurrentChapter() {
                let ai = 0;
                for (let i = 0; i < chapters.length; i++) { if (this.currentTime >= chapters[i].time) ai = i; }
                return { index: ai, chapter: chapters[ai] };
            },

            play() {
                if (this.isPlaying) return;
                this.isPlaying = true;
                playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';

                const speed = parseFloat(speedSel.value);
                video.playbackRate = speed;
                video.play().then(() => { video.style.display='block'; placeholder.style.display='none'; })
                            .catch(() => { video.style.display='none'; placeholder.style.display='flex'; });

                // Resume MP3 if mid-segment, else TTS resume or retrigger
                if (currentAudio) {
                    currentAudio.playbackRate = speed;
                    currentAudio.play().then(() => console.log('Playback resumed (MP3)')).catch(() => {});
                } else if (window.speechSynthesis && window.speechSynthesis.paused) {
                    window.speechSynthesis.resume();
                    console.log('Playback resumed (TTS)');
                } else {
                    // Force narration for current segment when pressing play
                    const list = demoSubtitles[this.currentLang];
                    const seg  = list.find(s => this.currentTime >= s.start && this.currentTime < s.end);
                    if (seg) {
                        const idx = list.indexOf(seg);
                        if (idx !== lastSpokenIndex) {
                            lastSpokenIndex = idx;
                            _startNarration(seg.text, this.currentLang, idx);
                        }
                    }
                }

                clearInterval(playbackInterval);
                const self = this;
                playbackInterval = setInterval(() => {
                    try {
                        if (video.style.display === 'block') {
                            self.currentTime = Math.floor(video.currentTime);
                        } else {
                            self.currentTime += 1;
                        }
                        self.sceneActiveTime += 1;

                        if (self.currentTime >= 200) {
                            self.currentTime = 200;
                            self.pause();
                            console.log('Demo Completed');
                            self.update();
                            setTimeout(() => {
                                if (modal.style.display !== 'none') {
                                    document.getElementById('demo-finish-overlay').style.display = 'flex';
                                }
                            }, 5000);
                            return;
                        }

                        // Stuck-scene recovery
                        const cur = self.getCurrentChapter();
                        const ni  = cur.index + 1;
                        if (ni < chapters.length) {
                            const nxt = chapters[ni];
                            const expectedDur = (nxt.time - cur.chapter.time) / speed;
                            if (self.currentTime >= nxt.time + 3 || self.sceneActiveTime > expectedDur + 5) {
                                self.currentTime    = nxt.time;
                                self.sceneActiveTime = 0;
                            }
                        }

                        seekbar.value = self.currentTime;
                        self.update();
                        localStorage.setItem('demo_watched_progress', self.currentTime);
                    } catch(err) {
                        console.error('[Demo Interval Error]', err);
                        const cur = self.getCurrentChapter();
                        if (cur.index + 1 < chapters.length) {
                            self.currentTime    = chapters[cur.index + 1].time;
                            self.sceneActiveTime = 0;
                            self.update();
                        }
                    }
                }, 1000 / speed);
            },

            pause() {
                this.isPlaying = false;
                playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                video.pause();
                clearInterval(playbackInterval);
                if (currentAudio) { currentAudio.pause(); console.log('Narration Paused (MP3)'); }
                if (window.speechSynthesis && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
                    window.speechSynthesis.pause();
                    console.log('Narration Paused (TTS)');
                }
            },

            jump(timeSec) {
                this.currentTime    = Math.max(0, Math.min(200, timeSec));
                this.sceneActiveTime = 0;
                lastSpokenIndex     = -1;   // reset so narration re-fires for new position

                if (timeSec < 200) document.getElementById('demo-finish-overlay').style.display = 'none';
                if (video.style.display === 'block') video.currentTime = this.currentTime;

                _stopCurrentNarration();  // cleanly stop anything currently speaking

                seekbar.value = this.currentTime;
                this.update();
                if (this.isPlaying) this.play();
            },

            update() {
                try {
                    _updateTimestamp(this.currentTime);
                    _updateCaptions(this.currentTime);
                    _updateChaptersHighlight(this.currentTime);
                    _updateChecklist(this.currentTime);
                    _updateTooltips(this.currentTime);
                    _updateViewport(this.currentTime);
                } catch(e) { console.error('[UI Update Error]', e); }
            }
        };

        demoController.init();

        /* ════════════════════════════════════════════════════════════
           CONTROL BINDINGS
        ════════════════════════════════════════════════════════════ */
        playBtn.addEventListener('click', () => {
            if (demoController.isPlaying) demoController.pause(); else demoController.play();
        });

        muteBtn.addEventListener('click', () => {
            isMuted = !isMuted;
            muteBtn.innerHTML = isMuted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
            volSlider.value = isMuted ? 0 : 80;
            if (musicNode && audioCtx) musicNode.gain.gain.setValueAtTime(_padVol(1), audioCtx.currentTime);
            if (currentAudio)    currentAudio.volume    = isMuted ? 0 : 1.0;
            if (currentUtterance) currentUtterance.volume = isMuted ? 0 : 1.0;
        });

        volSlider.addEventListener('input', () => {
            isMuted = parseInt(volSlider.value) === 0;
            muteBtn.innerHTML = isMuted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
            if (musicNode && audioCtx) musicNode.gain.gain.setValueAtTime(_padVol(1), audioCtx.currentTime);
        });

        speedSel.addEventListener('change', () => {
            const speed = parseFloat(speedSel.value);
            console.log('Playback Speed Changed →', speed);
            video.playbackRate = speed;
            if (currentAudio) currentAudio.playbackRate = speed;
            // Re-start interval at new speed if playing
            if (demoController.isPlaying) {
                clearInterval(playbackInterval);
                demoController.isPlaying = false;
                demoController.play();
            }
        });

        langSel.addEventListener('change', () => {
            currentLang = langSel.value;
            demoController.currentLang = langSel.value;
            localStorage.setItem('demo_language_choice', currentLang);
            console.log('Language Changed →', currentLang);
            lastSpokenIndex = -1;
            _stopCurrentNarration();
            demoController.update();
        });

        /* Quality / Screen Mode */
        qualityBtn.addEventListener('click', e => { e.stopPropagation(); qualityMenu.style.display = qualityMenu.style.display === 'block' ? 'none' : 'block'; });
        document.addEventListener('click', () => { if (qualityMenu) qualityMenu.style.display = 'none'; });
        qualityMenu.querySelectorAll('div').forEach(item => {
            item.addEventListener('click', e => {
                e.stopPropagation();
                qualityBtn.querySelector('span').textContent = item.textContent;
                qualityMenu.style.display = 'none';
                applyScreenMode(item.getAttribute('data-val'));
            });
            item.addEventListener('mouseenter', () => { item.style.background = 'rgba(0,240,255,.15)'; item.style.color = 'var(--accent)'; });
            item.addEventListener('mouseleave', () => { item.style.background = 'transparent';          item.style.color = '#FFF'; });
        });
        document.getElementById('ctrl-theater').addEventListener('click',    () => { qualityBtn.querySelector('span').textContent = 'Theater Mode'; applyScreenMode('theater'); });
        document.getElementById('ctrl-fullscreen').addEventListener('click', () => { qualityBtn.querySelector('span').textContent = 'Full Screen';  applyScreenMode('fullscreen'); });
        document.getElementById('ctrl-pip').addEventListener('click', togglePiP);
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) { applyScreenMode('small'); qualityBtn.querySelector('span').textContent = 'Small Window'; }
        });

        /* Transport */
        document.getElementById('ctrl-prev-ch').addEventListener('click', () => {
            const prev = chapters.filter(c => c.time < demoController.currentTime);
            demoController.jump(prev.length ? prev[prev.length-1].time : 0);
        });
        document.getElementById('ctrl-next-ch').addEventListener('click', () => {
            const nxt = chapters.find(c => c.time > demoController.currentTime);
            demoController.jump(nxt ? nxt.time : 200);
        });
        document.getElementById('ctrl-back-10').addEventListener('click',   () => demoController.jump(Math.max(0,   demoController.currentTime - 10)));
        document.getElementById('ctrl-fwd-10').addEventListener('click',    () => demoController.jump(Math.min(200, demoController.currentTime + 10)));
        document.getElementById('ctrl-replay').addEventListener('click',    () => demoController.jump(0));
        document.getElementById('ctrl-skip-intro').addEventListener('click',() => demoController.jump(15));
        seekbar.addEventListener('input', () => demoController.jump(parseInt(seekbar.value)));
        document.getElementById('ctrl-exit').addEventListener('click', showExitConfirm);

        /* Finish overlay */
        function _closeModal() {
            _stopCurrentNarration(); stopAmbientPad();
            window.removeEventListener('keydown', escHandler);
            modal.style.display = 'none';
        }
        document.getElementById('btn-finish-valuation').addEventListener('click', () => {
            _closeModal();
            const fs = document.getElementById('quick-valuation-section') || document.querySelector('.quick-valuation');
            if (fs) fs.scrollIntoView({ behavior: 'smooth' });
        });
        document.getElementById('btn-finish-replay').addEventListener('click', () => {
            document.getElementById('demo-finish-overlay').style.display = 'none';
            demoController.jump(0);
        });
        document.getElementById('btn-finish-close').addEventListener('click', _closeModal);

        /* Simulated canvas CTA */
        simulatedBody.addEventListener('click', e => {
            const t = e.target.closest('button');
            if (!t) return;
            if (t.id === 'finish-start-val') {
                _closeModal();
                const fs = document.getElementById('quick-valuation-section') || document.querySelector('.quick-valuation');
                if (fs) fs.scrollIntoView({ behavior: 'smooth' });
            } else if (t.id === 'finish-watch-again') {
                demoController.jump(0);
            } else if (t.id === 'finish-interactive-tour') {
                _closeModal(); startGuidedTour();
            }
        });

        /* ════════════════════════════════════════════════════════════
           UI UPDATERS (driven by master clock every tick)
        ════════════════════════════════════════════════════════════ */
        function _updateTimestamp(t) {
            const m = String(Math.floor(t/60)).padStart(2,'0');
            const s = String(t%60).padStart(2,'0');
            timestamp.textContent = `${m}:${s} / 03:20`;
        }

        function _updateCaptions(t) {
            try {
                const list   = demoSubtitles[currentLang];
                if (!list) return;
                const active = list.find(s => t >= s.start && t < s.end);

                if (active) {
                    const prog   = (t - active.start) / (active.end - active.start);
                    const words  = active.text.split(' ');
                    const hiIdx  = Math.min(words.length-1, Math.floor(prog * words.length));
                    captionBox.innerHTML = words.map((w,i) =>
                        i === hiIdx
                          ? `<span style="color:var(--accent);font-weight:800;text-shadow:0 0 8px var(--accent-glow)">${w}</span>`
                          : w
                    ).join(' ');

                    // ── trigger narration for this segment ──────────
                    const idx = list.indexOf(active);
                    if (idx !== lastSpokenIndex && demoController.isPlaying) {
                        lastSpokenIndex = idx;
                        _startNarration(active.text, currentLang, idx);
                    }
                } else {
                    captionBox.innerHTML = '';
                }
            } catch(e) { console.error('[Captions Error]', e); }
        }

        function _updateChaptersHighlight(t) {
            try {
                Array.from(chaptersList.children).forEach((el, idx) => {
                    const next = idx+1 < chapters.length ? chapters[idx+1].time : 200;
                    if (t >= chapters[idx].time && t < next) {
                        el.style.background   = 'rgba(0,240,255,.08)';
                        el.style.borderColor  = 'rgba(0,240,255,.25)';
                        el.style.color        = '#FFF';
                    } else {
                        el.style.background   = 'rgba(255,255,255,.015)';
                        el.style.borderColor  = 'rgba(255,255,255,.03)';
                        el.style.color        = 'rgba(255,255,255,.7)';
                    }
                });
            } catch(e){}
        }

        function _updateChecklist(t) {
            try {
                const limits = [15, 35, 70, 95, 105, 120, 135, 150];
                Array.from(checklist.children).forEach((el, i) => {
                    const icon = el.querySelector('i');
                    if (t >= limits[i]) {
                        el.classList.add('live-active-feature');
                        if (icon) icon.className = 'fa-solid fa-circle-check live-check';
                    } else {
                        el.classList.remove('live-active-feature');
                        if (icon) icon.className = 'fa-regular fa-circle-check';
                    }
                });
            } catch(e){}
        }

        function _updateTooltips(t) {
            try {
                const tip = tooltipsTimeline.find(x => t >= x.time && t < x.time+4);
                if (tip) { tooltipBox.textContent = tip.text; tooltipBox.style.display = 'block'; }
                else       { tooltipBox.style.display = 'none'; }
            } catch(e){}
        }

        function _updateViewport(t) {
            try {
                if (!simulatedBody || !simulatedUrl) return;
                let url  = 'https://karmanivaluation.in';
                let scene= '';
                let html = '';

                if (simulatedCursor) {
                    let cx=50, cy=50;
                    if      (t<15)  { simulatedCursor.style.display='none'; }
                    else if (t<35)  { cx=20; cy=25; }
                    else if (t<42)  { cx=35; cy=45; }
                    else if (t<50)  { cx=70; cy=45; }
                    else if (t<60)  { cx=50; cy=75; }
                    else if (t<70)  { cx=50; cy=50; }
                    else if (t<95)  { cx=75; cy=80; }
                    else if (t<105) { cx=30; cy=60; }
                    else if (t<120) { cx=85; cy=30; }
                    else if (t<135) { cx=(t%2===0)?25:75; cy=50; }
                    else if (t<150) { cx=55; cy=55; }
                    else if (t<165) { cx=90; cy=35; }
                    else if (t<180) { cx=40; cy=60; }
                    else if (t<195) { cx=35; cy=50; }
                    else            { simulatedCursor.style.display='none'; }
                    if (t>=15 && t<195) {
                        simulatedCursor.style.display='block';
                        simulatedCursor.style.left=`${cx}%`;
                        simulatedCursor.style.top=`${cy}%`;
                    }
                }

                if      (t<15)  { url+='/welcome'; scene='Welcome';
                    html=`<div style="text-align:center;animation:fadeIn .5s;width:100%">
                        <div style="perspective:400px;width:120px;height:60px;margin:0 auto 1rem">
                            <svg width="120" height="60" viewBox="0 0 120 60" style="fill:none;stroke:var(--accent);stroke-width:1.5;transform:rotateY(${t*24}deg);transform-style:preserve-3d;filter:drop-shadow(0 0 10px var(--accent-glow))">
                                <path d="M10 40 L20 30 L45 28 L60 15 L90 15 L105 32 L115 38 L115 48 L105 50 L15 50 Z"/>
                                <circle cx="30" cy="48" r="8" fill="#000" stroke="var(--accent)" stroke-width="1.5"/>
                                <circle cx="90" cy="48" r="8" fill="#000" stroke="var(--accent)" stroke-width="1.5"/>
                            </svg>
                        </div>
                        <h3 style="color:#FFF;font-size:1.45rem;font-weight:800;margin:0 0 .5rem;text-shadow:0 0 12px var(--accent)">KARMANI AI CAR VALUATORS</h3>
                        <p style="color:var(--text-gray);font-size:.8rem;letter-spacing:.05em;margin:0">AI PRE-OWNED AUTOMOTIVE EXPLORER</p>
                    </div>`; }
                else if (t<35)  { url+='/home'; scene='Homepage';
                    html=`<div style="width:100%;text-align:left;animation:slideIn .5s">
                        <span class="section-badge" style="font-size:.6rem;padding:.25rem .65rem;border-color:var(--accent)">True Market Index</span>
                        <h4 style="color:#FFF;font-size:1.15rem;font-weight:800;margin:.5rem 0">Know Your Car's <span style="color:var(--accent)">True Value</span></h4>
                        <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.04);border-radius:8px;padding:.75rem;display:flex;justify-content:space-between;align-items:center">
                            <div><span style="font-size:.6rem;color:var(--text-gray);display:block">ACTIVE CORES</span><strong style="color:var(--accent);font-size:1.1rem">30,705 Specs</strong></div>
                            <svg width="60" height="30" viewBox="0 0 60 30" style="fill:var(--accent);animation:pulse 1.5s infinite"><path d="M10 20 L20 15 L35 15 L45 20 L55 20 L50 25 L15 25 Z"/><circle cx="20" cy="25" r="4" fill="#000" stroke="var(--accent)" stroke-width="1"/><circle cx="45" cy="25" r="4" fill="#000" stroke="var(--accent)" stroke-width="1"/></svg>
                        </div>
                    </div>`; }
                else if (t<60)  { url+='/valuation'; scene='Car Valuation';
                    const b=(t<42)?'highlight-border':'', m=(t>=42&&t<50)?'highlight-border':'', btn=(t>=50)?'highlight-border':'';
                    html=`<div style="width:100%;text-align:left;animation:fadeIn .5s">
                        <strong style="color:var(--accent);font-size:.8rem;display:block;margin-bottom:.5rem"><i class="fa-solid fa-calculator"></i> Input Specifications</strong>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.55rem;margin-bottom:.75rem">
                            <div class="${b}" style="background:rgba(255,255,255,.02);padding:.45rem;border-radius:6px;border:1px solid rgba(255,255,255,.08);font-size:.725rem;color:#FFF"><span style="font-size:.55rem;color:var(--text-gray);display:block">BRAND</span>Maruti Suzuki</div>
                            <div class="${m}" style="background:rgba(255,255,255,.02);padding:.45rem;border-radius:6px;border:1px solid rgba(255,255,255,.08);font-size:.725rem;color:#FFF"><span style="font-size:.55rem;color:var(--text-gray);display:block">MODEL</span>Swift</div>
                        </div>
                        <button class="btn-submit-valuation ${btn}" style="width:100%;font-size:.75rem;padding:.55rem;border-radius:6px;justify-content:center;pointer-events:none"><i class="fa-solid fa-wand-magic-sparkles"></i> Get AI Valuation</button>
                    </div>`; }
                else if (t<70)  { url+='/api/ai-valuation'; scene='AI Processing';
                    html=`<div style="position:absolute;inset:0;border:1px solid rgba(0,240,255,.15);display:flex;flex-direction:column;justify-content:center;align-items:center">
                        <div style="width:100%;height:2.5px;background:linear-gradient(90deg,transparent,var(--accent),transparent);position:absolute;top:0;animation:scanLine 2s infinite linear"></div>
                        <i class="fa-solid fa-network-wired" style="font-size:2.5rem;color:var(--accent);margin-bottom:.85rem;animation:pulse 1s infinite"></i>
                        <h4 style="color:#FFF;font-size:.95rem;margin:0 0 .25rem">Fitting Random Forest Regressor…</h4>
                        <p style="color:var(--text-gray);font-size:.7rem;font-family:monospace;margin:0">X_test shape: (12282, 24)</p>
                    </div>`; }
                else if (t<95)  { url+='/report/active'; scene='AI Report';
                    const pdf=(t>=85)?'highlight-border':'';
                    html=`<div style="width:100%;text-align:left;animation:slideIn .5s">
                        <div style="display:flex;justify-content:space-between;align-items:center">
                            <span class="section-badge" style="font-size:.6rem;background:rgba(76,175,80,.1);color:#4CAF50;border-color:rgba(76,175,80,.2);padding:.25rem .65rem">Excellent Deal</span>
                            <button class="${pdf}" style="background:none;border:1px solid rgba(0,240,255,.2);font-size:.6rem;padding:.25rem .5rem;border-radius:4px;color:var(--accent);pointer-events:none"><i class="fa-solid fa-file-pdf"></i> PDF</button>
                        </div>
                        <div style="margin:.5rem 0 .75rem"><span style="font-size:.6rem;color:var(--text-gray);display:block">ESTIMATED MARKET PRICE</span><strong style="color:var(--accent);font-size:1.35rem">₹ 5,46,000</strong></div>
                        <div style="display:flex;justify-content:space-between;font-size:.7rem;border-top:1px solid rgba(255,255,255,.06);padding-top:.55rem">
                            <div><span style="color:var(--text-gray)">AI Score:</span> <strong style="color:#FFF">99/100</strong></div>
                            <div><span style="color:var(--text-gray)">Confidence:</span> <strong style="color:#FFF">88%</strong></div>
                        </div>
                    </div>`; }
                else if (t<105) { url+='/dashboard'; scene='Dashboard';
                    html=`<div style="width:100%;text-align:left;animation:fadeIn .5s">
                        <strong style="color:#FFF;font-size:.9rem;display:block;margin-bottom:.65rem">Overview Dashboard</strong>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.55rem">
                            <div style="background:rgba(255,255,255,.015);border:1px solid rgba(255,255,255,.04);padding:.5rem;border-radius:6px"><span style="font-size:.55rem;color:var(--text-gray)">VALUED VEHICLES</span><h5 style="color:#FFF;margin:.15rem 0 0;font-size:1rem">12</h5></div>
                            <div style="background:rgba(255,255,255,.015);border:1px solid rgba(255,255,255,.04);padding:.5rem;border-radius:6px"><span style="font-size:.55rem;color:var(--text-gray)">NET WORTH</span><h5 style="color:var(--accent);margin:.15rem 0 0;font-size:.9rem">₹ 64.8 L</h5></div>
                        </div>
                    </div>`; }
                else if (t<120) { url+='/garage'; scene='My Garage';
                    html=`<div style="width:100%;text-align:left;animation:slideIn .5s">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem">
                            <strong style="color:#FFF;font-size:.85rem">My Garage (2 Cars)</strong>
                            <span style="font-size:.6rem;color:#FF3366;background:rgba(255,51,102,.1);padding:.15rem .35rem;border-radius:4px;animation:pulse 1s infinite"><i class="fa-solid fa-triangle-exclamation"></i> Alerts</span>
                        </div>
                        <div style="background:rgba(255,255,255,.015);border:1px solid rgba(255,255,255,.04);padding:.55rem;border-radius:6px;font-size:.7rem;display:flex;justify-content:space-between">
                            <div><strong style="color:#FFF;display:block">Maruti Swift LXi</strong><span style="color:var(--text-gray);font-size:.6rem">MH-12-AB-1234</span></div>
                            <span style="color:#FF3366;font-size:.6rem;font-weight:700;animation:pulse 1s infinite">PUC Expired</span>
                        </div>
                    </div>`; }
                else if (t<135) { url+='/compare'; scene='Compare Cars';
                    html=`<div style="width:100%;text-align:left;animation:fadeIn .5s">
                        <strong style="color:#FFF;font-size:.85rem;display:block;margin-bottom:.5rem">Compare Models</strong>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;text-align:center;font-size:.7rem;margin-bottom:.55rem">
                            <div style="background:rgba(0,240,255,.04);border:1px solid rgba(0,240,255,.15);padding:.45rem;border-radius:6px"><strong style="color:var(--accent)">Swift LXi</strong></div>
                            <div style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.04);padding:.45rem;border-radius:6px"><strong style="color:#FFF">Dzire VXi</strong></div>
                        </div>
                        <div style="font-size:.55rem;color:var(--text-gray);display:flex;justify-content:space-between;margin-bottom:.15rem"><span>AI SCORE DIFF</span><span>+4 pts</span></div>
                        <div style="width:100%;height:4px;background:rgba(255,255,255,.05);border-radius:2px;overflow:hidden"><div style="width:75%;height:100%;background:var(--accent)"></div></div>
                    </div>`; }
                else if (t<150) { url+='/market-intelligence'; scene='Market Intelligence';
                    html=`<div style="width:100%;text-align:left;animation:slideIn .5s">
                        <strong style="color:#FFF;font-size:.85rem;display:block;margin-bottom:.5rem">India Regional Analytics</strong>
                        <div class="highlight-border" style="background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.04);padding:.55rem;border-radius:6px;font-size:.7rem">
                            <strong style="color:var(--accent);display:block;margin-bottom:.25rem">Maharashtra (MH)</strong>
                            <div style="display:flex;justify-content:space-between;font-size:.6rem;color:var(--text-gray)"><span>Demand: <strong style="color:#4CAF50">High</strong></span><span>Avg: <strong style="color:#FFF">₹5.8 L</strong></span></div>
                        </div>
                    </div>`; }
                else if (t<165) { url+='/favorites'; scene='Favorites';
                    html=`<div style="width:100%;text-align:left;animation:fadeIn .5s">
                        <strong style="color:#FFF;font-size:.85rem;display:block;margin-bottom:.5rem"><i class="fa-solid fa-star" style="color:#FFC107;animation:pulse 1s infinite"></i> Bookmarked</strong>
                        <div style="background:rgba(255,255,255,.015);border:1px solid rgba(255,255,255,.04);padding:.5rem;border-radius:6px;display:flex;justify-content:space-between;align-items:center;font-size:.7rem">
                            <span style="color:#FFF">Jeep Compass Model S</span><span style="color:var(--accent);font-weight:700">₹18.5 L</span>
                        </div>
                    </div>`; }
                else if (t<180) { url+='/profile'; scene='Profile';
                    html=`<div style="width:100%;text-align:left;animation:slideIn .5s">
                        <strong style="color:#FFF;font-size:.85rem;display:block;margin-bottom:.5rem">Account Profile</strong>
                        <div style="background:rgba(255,255,255,.02);padding:.5rem;border-radius:6px;border:1px solid rgba(255,255,255,.05);font-size:.7rem">
                            <span style="color:var(--text-gray);display:block;font-size:.55rem">ACTIVE SESSION</span>
                            <span>atharav.karmani@apex.com</span>
                        </div>
                    </div>`; }
                else if (t<195) { url+='/admin'; scene='Admin';
                    html=`<div style="width:100%;text-align:left;animation:fadeIn .5s">
                        <strong style="color:#FF3366;font-size:.85rem;display:block;margin-bottom:.5rem"><i class="fa-solid fa-lock"></i> Admin Control Room</strong>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.45rem;font-size:.6rem;color:var(--text-gray)">
                            <div style="background:rgba(255,255,255,.015);padding:.4rem;border-radius:4px"><span>TOTAL USERS</span><strong style="display:block;color:#FFF;font-size:.85rem;margin-top:.15rem">1,842</strong></div>
                            <div style="background:rgba(255,255,255,.015);padding:.4rem;border-radius:4px"><span>API HEALTH</span><strong style="display:block;color:#4CAF50;font-size:.85rem;margin-top:.15rem">99.9%</strong></div>
                        </div>
                    </div>`; }
                else            { url+='/finish'; scene='Ending';
                    html=`<div style="text-align:center;animation:fadeIn .8s;padding:1rem;width:100%">
                        <div style="width:60px;height:60px;border-radius:50%;background:rgba(76,175,80,.1);border:2px solid #4CAF50;display:flex;justify-content:center;align-items:center;margin:0 auto 1rem;box-shadow:0 0 20px rgba(76,175,80,.2)">
                            <i class="fa-solid fa-circle-check" style="color:#4CAF50;font-size:1.8rem"></i>
                        </div>
                        <h4 style="color:#FFF;font-size:1.2rem;font-weight:800;margin:0 0 .25rem">Congratulations!</h4>
                        <p style="color:var(--text-gray);font-size:.75rem;margin-bottom:1.25rem">You have completed the KARMANI AI CAR VALUATORS Demo.</p>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.55rem">
                            <button id="finish-start-val" class="btn-submit-valuation" style="font-size:.7rem;padding:.45rem;border-radius:6px;font-weight:700"><i class="fa-solid fa-calculator"></i> Valuation</button>
                            <button id="finish-watch-again" class="btn-result-reset" style="font-size:.7rem;padding:.45rem;border-radius:6px"><i class="fa-solid fa-rotate-left"></i> Watch Again</button>
                            <button id="finish-interactive-tour" class="btn-result-reset" style="font-size:.7rem;padding:.45rem;border-radius:6px"><i class="fa-solid fa-route"></i> Take Tour</button>
                            <a href="/download-user-guide" class="btn-result-pdf" style="font-size:.7rem;padding:.45rem;border-radius:6px;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:.25rem"><i class="fa-solid fa-file-pdf"></i> PDF Guide</a>
                        </div>
                    </div>`; }

                if (scene !== lastSceneName) {
                    lastSceneName = scene;
                    console.log(`[Demo Debug] Current Scene: ${scene}`);
                }
                simulatedUrl.textContent  = url;
                simulatedBody.innerHTML   = html;
            } catch(e) { console.error('[Viewport Error]', e); }
        }
    }
}

// ==========================================
// SCROLL REVEAL & STATS COUNTERS TRIGGERS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal setup
    const revealElements = document.querySelectorAll('.reveal-fade-up');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Stats Counters Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000; // 2 seconds
        const stepTime = 30;
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            let displayVal = Math.floor(current);
            if (target >= 1000) {
                displayVal = displayVal.toLocaleString('en-US');
            }
            el.textContent = displayVal + suffix;
        }, stepTime);
    };

    const statsSection = document.querySelector('.live-stats-strip');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(num => animateCounter(num));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        statsObserver.observe(statsSection);
    }
});

