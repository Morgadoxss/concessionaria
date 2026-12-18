/* Fotos reais dos modelos, de licença livre (Wikimedia Commons).
   Crédito de cada autor aparece no detalhe do veículo. */
export interface CarPhoto { src500: string; src960: string; page: string; artist: string; license: string }

export const CAR_PHOTOS: Record<string, CarPhoto> = {
  'Toyota Corolla': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Toyota_Corolla_Altis_%28E210%29_white_in_Taichung_20210214.jpg/500px-Toyota_Corolla_Altis_%28E210%29_white_in_Taichung_20210214.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Toyota_Corolla_Altis_%28E210%29_white_in_Taichung_20210214.jpg/960px-Toyota_Corolla_Altis_%28E210%29_white_in_Taichung_20210214.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Toyota_Corolla_Altis_(E210)_white_in_Taichung_20210214.jpg',
    artist: 'WC-QHS',
    license: 'CC BY-SA 4.0'
  },
  'Volkswagen T-Cross': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Volkswagen_T-Cross_1X7A0366.jpg/500px-Volkswagen_T-Cross_1X7A0366.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Volkswagen_T-Cross_1X7A0366.jpg/960px-Volkswagen_T-Cross_1X7A0366.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Volkswagen_T-Cross_1X7A0366.jpg',
    artist: 'Alexander Migl',
    license: 'CC BY-SA 4.0'
  },
  'Jeep Compass': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Jeep_Compass_MP_Shishi_01_2022-06-17.jpg/500px-Jeep_Compass_MP_Shishi_01_2022-06-17.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Jeep_Compass_MP_Shishi_01_2022-06-17.jpg/960px-Jeep_Compass_MP_Shishi_01_2022-06-17.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Jeep_Compass_MP_Shishi_01_2022-06-17.jpg',
    artist: 'JamesYoung8167',
    license: 'CC BY-SA 4.0'
  },
  'Chevrolet Onix': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/2022_Chevrolet_Onix_RS_1.0_Turbo.jpg/500px-2022_Chevrolet_Onix_RS_1.0_Turbo.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/2022_Chevrolet_Onix_RS_1.0_Turbo.jpg/960px-2022_Chevrolet_Onix_RS_1.0_Turbo.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:2022_Chevrolet_Onix_RS_1.0_Turbo.jpg',
    artist: 'Just a Man',
    license: 'CC BY 4.0'
  },
  'Hyundai HB20': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Hyundai_HB20_Comfort_Plus_2025.jpg/500px-Hyundai_HB20_Comfort_Plus_2025.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Hyundai_HB20_Comfort_Plus_2025.jpg/960px-Hyundai_HB20_Comfort_Plus_2025.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Hyundai_HB20_Comfort_Plus_2025.jpg',
    artist: 'Just a Man',
    license: 'CC BY 4.0'
  },
  'Fiat Fastback': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/2024_Fiat_Fastback_1.3_GSE_Turbo_270_%28front%29.jpg/500px-2024_Fiat_Fastback_1.3_GSE_Turbo_270_%28front%29.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/2024_Fiat_Fastback_1.3_GSE_Turbo_270_%28front%29.jpg/960px-2024_Fiat_Fastback_1.3_GSE_Turbo_270_%28front%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:2024_Fiat_Fastback_1.3_GSE_Turbo_270_(front).jpg',
    artist: 'Just a Man',
    license: 'CC BY 4.0'
  },
  'Honda Civic': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Honda_Civic_2.0_i-VTEC_FCFK_Lunar_Silver_Metallic_%288%29.jpg/500px-Honda_Civic_2.0_i-VTEC_FCFK_Lunar_Silver_Metallic_%288%29.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Honda_Civic_2.0_i-VTEC_FCFK_Lunar_Silver_Metallic_%288%29.jpg/960px-Honda_Civic_2.0_i-VTEC_FCFK_Lunar_Silver_Metallic_%288%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Honda_Civic_2.0_i-VTEC_FCFK_Lunar_Silver_Metallic_(8).jpg',
    artist: 'Damian B Oh',
    license: 'CC BY-SA 4.0'
  },
  'Toyota Hilux': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Toyota_Hilux_2022.jpg/500px-Toyota_Hilux_2022.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Toyota_Hilux_2022.jpg/960px-Toyota_Hilux_2022.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Toyota_Hilux_2022.jpg',
    artist: 'الدعوة السلفية في السعودية 2025',
    license: 'CC BY-SA 4.0'
  },
  'Volkswagen Polo': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Volkswagen_Polo_VI_%282021%29_IMG_5320.jpg/500px-Volkswagen_Polo_VI_%282021%29_IMG_5320.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Volkswagen_Polo_VI_%282021%29_IMG_5320.jpg/960px-Volkswagen_Polo_VI_%282021%29_IMG_5320.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Volkswagen_Polo_VI_(2021)_IMG_5320.jpg',
    artist: 'Alexander Migl',
    license: 'CC BY-SA 4.0'
  },
  'Hyundai Creta': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/2022_Hyundai_Creta_SE.jpg/500px-2022_Hyundai_Creta_SE.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/2022_Hyundai_Creta_SE.jpg/960px-2022_Hyundai_Creta_SE.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:2022_Hyundai_Creta_SE.jpg',
    artist: 'Chanokchon',
    license: 'CC BY-SA 4.0'
  },
  'Fiat Argo': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Fiat_Argo_1.3_Trekking_2020.jpg/500px-Fiat_Argo_1.3_Trekking_2020.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Fiat_Argo_1.3_Trekking_2020.jpg/960px-Fiat_Argo_1.3_Trekking_2020.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Fiat_Argo_1.3_Trekking_2020.jpg',
    artist: 'RL GNZLZ',
    license: 'CC BY-SA 2.0'
  },
  'Renault Kwid': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Renault_Kwid_1.0_Outsider_2024_%2853459301692%29.jpg/500px-Renault_Kwid_1.0_Outsider_2024_%2853459301692%29.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Renault_Kwid_1.0_Outsider_2024_%2853459301692%29.jpg/960px-Renault_Kwid_1.0_Outsider_2024_%2853459301692%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Renault_Kwid_1.0_Outsider_2024_(53459301692).jpg',
    artist: 'RL GNZLZ from Chile',
    license: 'CC BY-SA 2.0'
  },
  'Ford Ranger': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Ford_Ranger_Stormtrak_%28T6%2C_P375%29_1X7A0319.jpg/500px-Ford_Ranger_Stormtrak_%28T6%2C_P375%29_1X7A0319.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Ford_Ranger_Stormtrak_%28T6%2C_P375%29_1X7A0319.jpg/960px-Ford_Ranger_Stormtrak_%28T6%2C_P375%29_1X7A0319.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Ford_Ranger_Stormtrak_(T6,_P375)_1X7A0319.jpg',
    artist: 'Alexander Migl',
    license: 'CC BY-SA 4.0'
  },
  'Nissan Kicks': {
    src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Nissan_Kicks_1.2_VL_Electric_Power_Hybrid_2022_%281%29.jpg/500px-Nissan_Kicks_1.2_VL_Electric_Power_Hybrid_2022_%281%29.jpg',
    src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Nissan_Kicks_1.2_VL_Electric_Power_Hybrid_2022_%281%29.jpg/960px-Nissan_Kicks_1.2_VL_Electric_Power_Hybrid_2022_%281%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Nissan_Kicks_1.2_VL_Electric_Power_Hybrid_2022_(1).jpg',
    artist: 'Captainmorlypogi1959',
    license: 'CC BY-SA 4.0'
  },
}

export const carPhoto = (brand: string, model: string) => CAR_PHOTOS[`${brand} ${model}`]
