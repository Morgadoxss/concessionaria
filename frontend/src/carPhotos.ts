/* Fotos reais dos modelos, de licença livre (Wikimedia Commons).
   Crédito de cada autor aparece no detalhe do veículo. */
export interface CarPhoto { src500: string; src960: string; page: string; artist: string; license: string; source?: string }
export interface GalleryPhoto extends CarPhoto { label: string }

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
  'Fiat Strada': {
    src500: 'https://images.pexels.com/photos/27310363/pexels-photo-27310363/free-photo-of-fiat-strada.jpeg?auto=compress&cs=tinysrgb&w=500',
    src960: 'https://images.pexels.com/photos/27310363/pexels-photo-27310363/free-photo-of-fiat-strada.jpeg?auto=compress&cs=tinysrgb&w=960',
    page: 'https://www.pexels.com/photo/fiat-strada-27310363/',
    artist: 'Shanai Edelberg',
    license: 'Licença Pexels',
    source: 'Pexels'
  },
  'Toyota Corolla Cross': {
    src500: 'https://images.pexels.com/photos/14825003/pexels-photo-14825003.jpeg?auto=compress&cs=tinysrgb&w=500',
    src960: 'https://images.pexels.com/photos/14825003/pexels-photo-14825003.jpeg?auto=compress&cs=tinysrgb&w=960',
    page: 'https://www.pexels.com/photo/a-parked-red-toyota-corolla-cross-14825003/',
    artist: 'Xuân Thống Trần',
    license: 'Licença Pexels',
    source: 'Pexels'
  },
  'Honda HR-V': {
    src500: 'https://images.pexels.com/photos/20796213/pexels-photo-20796213/free-photo-of-black-honda-hr-v.jpeg?auto=compress&cs=tinysrgb&w=500',
    src960: 'https://images.pexels.com/photos/20796213/pexels-photo-20796213/free-photo-of-black-honda-hr-v.jpeg?auto=compress&cs=tinysrgb&w=960',
    page: 'https://www.pexels.com/photo/black-honda-hr-v-20796213/',
    artist: 'Toàn Văn',
    license: 'Licença Pexels',
    source: 'Pexels'
  },
  'Jeep Renegade': {
    src500: 'https://images.pexels.com/photos/13674048/pexels-photo-13674048.jpeg?auto=compress&cs=tinysrgb&w=500',
    src960: 'https://images.pexels.com/photos/13674048/pexels-photo-13674048.jpeg?auto=compress&cs=tinysrgb&w=960',
    page: 'https://www.pexels.com/photo/orange-jeep-parked-on-gray-asphalt-road-13674048/',
    artist: 'Deane Bayas',
    license: 'Licença Pexels',
    source: 'Pexels'
  },
  'Fiat Toro': { src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/2024_Fiat_Toro_2.0_Volcano_4x4.jpg/500px-2024_Fiat_Toro_2.0_Volcano_4x4.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/2024_Fiat_Toro_2.0_Volcano_4x4.jpg/960px-2024_Fiat_Toro_2.0_Volcano_4x4.jpg', page: 'https://commons.wikimedia.org/wiki/File:2024_Fiat_Toro_2.0_Volcano_4x4.jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
  'Chevrolet Tracker': { src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/2023_Chevrolet_Tracker_1.2_Premier.jpg/500px-2023_Chevrolet_Tracker_1.2_Premier.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/2023_Chevrolet_Tracker_1.2_Premier.jpg/960px-2023_Chevrolet_Tracker_1.2_Premier.jpg', page: 'https://commons.wikimedia.org/wiki/File:2023_Chevrolet_Tracker_1.2_Premier.jpg', artist: 'Maxi-Napo-99', license: 'CC BY 4.0' },
  'Fiat Mobi': { src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/2024_Fiat_Mobi_1.0_Trekking.jpg/500px-2024_Fiat_Mobi_1.0_Trekking.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/2024_Fiat_Mobi_1.0_Trekking.jpg/960px-2024_Fiat_Mobi_1.0_Trekking.jpg', page: 'https://commons.wikimedia.org/wiki/File:2024_Fiat_Mobi_1.0_Trekking.jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
  'Fiat Cronos': { src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/2024_Fiat_Cronos_1.3_GSE_Precision.jpg/500px-2024_Fiat_Cronos_1.3_GSE_Precision.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/2024_Fiat_Cronos_1.3_GSE_Precision.jpg/960px-2024_Fiat_Cronos_1.3_GSE_Precision.jpg', page: 'https://commons.wikimedia.org/wiki/File:2024_Fiat_Cronos_1.3_GSE_Precision.jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
  'Volkswagen Virtus': { src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/2023_Volkswagen_Virtus_Topline_front_20230520.jpg/500px-2023_Volkswagen_Virtus_Topline_front_20230520.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/2023_Volkswagen_Virtus_Topline_front_20230520.jpg/960px-2023_Volkswagen_Virtus_Topline_front_20230520.jpg', page: 'https://commons.wikimedia.org/wiki/File:2023_Volkswagen_Virtus_Topline_front_20230520.jpg', artist: 'Dairokkan9', license: 'CC BY-SA 4.0' },
  'Volkswagen Nivus': { src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/2022_Volkswagen_Nivus_200_TSi_Highline.jpg/500px-2022_Volkswagen_Nivus_200_TSi_Highline.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/2022_Volkswagen_Nivus_200_TSi_Highline.jpg/960px-2022_Volkswagen_Nivus_200_TSi_Highline.jpg', page: 'https://commons.wikimedia.org/wiki/File:2022_Volkswagen_Nivus_200_TSi_Highline.jpg', artist: 'RL GNZLZ', license: 'CC BY-SA 2.0' },
  'Fiat Pulse': { src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/2023_Fiat_Pulse_1.0_Impetus_Turbo_200_CVT.jpg/500px-2023_Fiat_Pulse_1.0_Impetus_Turbo_200_CVT.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/2023_Fiat_Pulse_1.0_Impetus_Turbo_200_CVT.jpg/960px-2023_Fiat_Pulse_1.0_Impetus_Turbo_200_CVT.jpg', page: 'https://commons.wikimedia.org/wiki/File:2023_Fiat_Pulse_1.0_Impetus_Turbo_200_CVT.jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
  'Chevrolet S10': { src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Chevrolet_S-10_High_Country_2019.jpg/500px-Chevrolet_S-10_High_Country_2019.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Chevrolet_S-10_High_Country_2019.jpg/960px-Chevrolet_S-10_High_Country_2019.jpg', page: 'https://commons.wikimedia.org/wiki/File:Chevrolet_S-10_High_Country_2019.jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
  'Volkswagen Saveiro': { src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/2023_Volkswagen_Saveiro_1.6_Comfortline_double_cab.jpg/500px-2023_Volkswagen_Saveiro_1.6_Comfortline_double_cab.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/2023_Volkswagen_Saveiro_1.6_Comfortline_double_cab.jpg/960px-2023_Volkswagen_Saveiro_1.6_Comfortline_double_cab.jpg', page: 'https://commons.wikimedia.org/wiki/File:2023_Volkswagen_Saveiro_1.6_Comfortline_double_cab.jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
}

export const carPhoto = (brand: string, model: string) => CAR_PHOTOS[`${brand} ${model}`]

/* Fotos extras da galeria (além da foto principal), mesmo modelo,
   de bancos livres. Interior/painel/porta-malas identificados por modelo
   são raros nesses bancos; entram só fotos confirmadas do modelo. */
const GALLERY_EXTRAS: Record<string, GalleryPhoto[]> = {
  'Toyota Corolla': [
    { label: 'Lateral', src500: 'https://images.pexels.com/photos/37620310/pexels-photo-37620310/free-photo-of-white-toyota-corolla-on-beachfront.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/37620310/pexels-photo-37620310/free-photo-of-white-toyota-corolla-on-beachfront.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/white-toyota-corolla-on-beachfront-37620310/', artist: 'Mumtaz Niazi', license: 'Licença Pexels', source: 'Pexels' },
  ],
  'Honda Civic': [
    { label: 'Traseira', src500: 'https://images.pexels.com/photos/13118999/pexels-photo-13118999.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/13118999/pexels-photo-13118999.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/black-car-on-the-road-13118999/', artist: 'Denniz Futalan', license: 'Licença Pexels', source: 'Pexels' },
    { label: 'Lateral', src500: 'https://images.pexels.com/photos/6894433/pexels-photo-6894433.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/6894433/pexels-photo-6894433.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/a-blue-honda-civic-6894433/', artist: 'Sebastian Pichard', license: 'Licença Pexels', source: 'Pexels' },
  ],
  'Toyota Hilux': [
    { label: 'Lateral', src500: 'https://images.pexels.com/photos/18240251/pexels-photo-18240251/free-photo-of-black-toyota-hilux-pickup-truck-in-the-parking-lot.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/18240251/pexels-photo-18240251/free-photo-of-black-toyota-hilux-pickup-truck-in-the-parking-lot.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/black-toyota-hilux-pickup-truck-in-the-parking-lot-18240251/', artist: 'Mohsin Mirza', license: 'Licença Pexels', source: 'Pexels' },
    { label: 'Traseira', src500: 'https://images.pexels.com/photos/20323014/pexels-photo-20323014/free-photo-of-toyota-hilux-near-building.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/20323014/pexels-photo-20323014/free-photo-of-toyota-hilux-near-building.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/toyota-hilux-near-building-20323014/', artist: 'Ton Souza', license: 'Licença Pexels', source: 'Pexels' },
  ],
  'Volkswagen Polo': [
    { label: 'Lateral', src500: 'https://images.pexels.com/photos/27533382/pexels-photo-27533382/free-photo-of-modern-volkswagen-polo-on-sunset-road.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/27533382/pexels-photo-27533382/free-photo-of-modern-volkswagen-polo-on-sunset-road.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/modern-volkswagen-polo-on-sunset-road-27533382/', artist: 'Andrea Prochilo', license: 'Licença Pexels', source: 'Pexels' },
  ],
  'Ford Ranger': [
    { label: 'Exterior', src500: 'https://images.pexels.com/photos/16058145/pexels-photo-16058145/free-photo-of-ford-ranger-pick-up-truck.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/16058145/pexels-photo-16058145/free-photo-of-ford-ranger-pick-up-truck.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/ford-ranger-pick-up-truck-16058145/', artist: 'Alimurat Üral', license: 'Licença Pexels', source: 'Pexels' },
    { label: 'Traseira', src500: 'https://images.pexels.com/photos/16058146/pexels-photo-16058146/free-photo-of-back-view-of-ford-ranger.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/16058146/pexels-photo-16058146/free-photo-of-back-view-of-ford-ranger.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/back-view-of-ford-ranger-16058146/', artist: 'Alimurat Üral', license: 'Licença Pexels', source: 'Pexels' },
  ],
  'Fiat Strada': [
    { label: 'Exterior', src500: 'https://images.pexels.com/photos/27310362/pexels-photo-27310362/free-photo-of-fiat-strada.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/27310362/pexels-photo-27310362/free-photo-of-fiat-strada.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/fiat-strada-27310362/', artist: 'Shanai Edelberg', license: 'Licença Pexels', source: 'Pexels' },
  ],
  'Honda HR-V': [
    { label: 'Exterior', src500: 'https://images.pexels.com/photos/16816785/pexels-photo-16816785/free-photo-of-honda-hr-v-at-dusk.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/16816785/pexels-photo-16816785/free-photo-of-honda-hr-v-at-dusk.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/honda-hr-v-at-dusk-16816785/', artist: 'Nithula Perera', license: 'Licença Pexels', source: 'Pexels' },
  ],
  'Jeep Renegade': [
    { label: 'Detalhe', src500: 'https://images.pexels.com/photos/18383585/pexels-photo-18383585/free-photo-of-close-up-of-black-jeep-renegade.jpeg?auto=compress&cs=tinysrgb&w=500', src960: 'https://images.pexels.com/photos/18383585/pexels-photo-18383585/free-photo-of-close-up-of-black-jeep-renegade.jpeg?auto=compress&cs=tinysrgb&w=960', page: 'https://www.pexels.com/photo/close-up-of-black-jeep-renegade-18383585/', artist: 'Engin Akyurt', license: 'Licença Pexels', source: 'Pexels' },
  ],
}

/* Interior/painel/porta-malas e traseira identificados do modelo (Wikimedia Commons). */
const GALLERY_MORE: Record<string, GalleryPhoto[]> = {
  'Toyota Corolla': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/2019_Toyota_Corolla_Hybrid_Saloon_Interior.jpg/500px-2019_Toyota_Corolla_Hybrid_Saloon_Interior.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/2019_Toyota_Corolla_Hybrid_Saloon_Interior.jpg/960px-2019_Toyota_Corolla_Hybrid_Saloon_Interior.jpg', page: 'https://commons.wikimedia.org/wiki/File:2019_Toyota_Corolla_Hybrid_Saloon_Interior.jpg', artist: 'Vauxford', license: 'CC BY-SA 4.0' },
  ],
  'Volkswagen T-Cross': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/2019_Volkswagen_T-Cross_R-Line_1.0_Interior.jpg/500px-2019_Volkswagen_T-Cross_R-Line_1.0_Interior.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/2019_Volkswagen_T-Cross_R-Line_1.0_Interior.jpg/960px-2019_Volkswagen_T-Cross_R-Line_1.0_Interior.jpg', page: 'https://commons.wikimedia.org/wiki/File:2019_Volkswagen_T-Cross_R-Line_1.0_Interior.jpg', artist: 'Vauxford', license: 'CC BY-SA 4.0' },
  ],
  'Jeep Compass': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/2020_Jeep_Compass_interior.jpg/500px-2020_Jeep_Compass_interior.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/2020_Jeep_Compass_interior.jpg/960px-2020_Jeep_Compass_interior.jpg', page: 'https://commons.wikimedia.org/wiki/File:2020_Jeep_Compass_interior.jpg', artist: 'deathpallie325', license: 'CC BY-SA 4.0' },
  ],
  'Hyundai HB20': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/2023_Hyundai_HB20_1.0_T-GDi_Platinum_Plus_%28Brazil%29_interior_01.png/500px-2023_Hyundai_HB20_1.0_T-GDi_Platinum_Plus_%28Brazil%29_interior_01.png', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/2023_Hyundai_HB20_1.0_T-GDi_Platinum_Plus_%28Brazil%29_interior_01.png/960px-2023_Hyundai_HB20_1.0_T-GDi_Platinum_Plus_%28Brazil%29_interior_01.png', page: 'https://commons.wikimedia.org/wiki/File:2023_Hyundai_HB20_1.0_T-GDi_Platinum_Plus_(Brazil)_interior_01.png', artist: 'Autosdeprimera', license: 'CC BY 3.0' },
  ],
  'Fiat Fastback': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/2024_Fiat_Fastback_interior.jpg/500px-2024_Fiat_Fastback_interior.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/2024_Fiat_Fastback_interior.jpg/960px-2024_Fiat_Fastback_interior.jpg', page: 'https://commons.wikimedia.org/wiki/File:2024_Fiat_Fastback_interior.jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
  ],
  'Toyota Hilux': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Toyota_Hilux_GUN126_2.8_GR_Sport_-_interior_view.jpg/500px-Toyota_Hilux_GUN126_2.8_GR_Sport_-_interior_view.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Toyota_Hilux_GUN126_2.8_GR_Sport_-_interior_view.jpg/960px-Toyota_Hilux_GUN126_2.8_GR_Sport_-_interior_view.jpg', page: 'https://commons.wikimedia.org/wiki/File:Toyota_Hilux_GUN126_2.8_GR_Sport_-_interior_view.jpg', artist: 'Ethan Llamas', license: 'CC BY-SA 4.0' },
  ],
  'Hyundai Creta': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Hyundai_Creta_SU2_1.5_GLS_-_interior_view.jpg/500px-Hyundai_Creta_SU2_1.5_GLS_-_interior_view.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Hyundai_Creta_SU2_1.5_GLS_-_interior_view.jpg/960px-Hyundai_Creta_SU2_1.5_GLS_-_interior_view.jpg', page: 'https://commons.wikimedia.org/wiki/File:Hyundai_Creta_SU2_1.5_GLS_-_interior_view.jpg', artist: 'Ethan Llamas', license: 'CC BY-SA 4.0' },
  ],
  'Fiat Argo': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Interior_Fiat_Argo_1.0_2022.jpg/500px-Interior_Fiat_Argo_1.0_2022.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Interior_Fiat_Argo_1.0_2022.jpg/960px-Interior_Fiat_Argo_1.0_2022.jpg', page: 'https://commons.wikimedia.org/wiki/File:Interior_Fiat_Argo_1.0_2022.jpg', artist: 'Arthur RPereira', license: 'CC0' },
  ],
  'Nissan Kicks': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Nissan_KICKS_X%2B_e-4ORCE_%286AA-SNP16%29_interior.jpg/500px-Nissan_KICKS_X%2B_e-4ORCE_%286AA-SNP16%29_interior.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Nissan_KICKS_X%2B_e-4ORCE_%286AA-SNP16%29_interior.jpg/960px-Nissan_KICKS_X%2B_e-4ORCE_%286AA-SNP16%29_interior.jpg', page: 'https://commons.wikimedia.org/wiki/File:Nissan_KICKS_X%2B_e-4ORCE_(6AA-SNP16)_interior.jpg', artist: 'Tokumeigakarinoaoshima', license: 'CC0' },
  ],
  'Fiat Toro': [
    { label: 'Traseira', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Fiat_Toro_2024_Volcano_in_Montevideo%2C_Uruguay_%28rear%29.jpg/500px-Fiat_Toro_2024_Volcano_in_Montevideo%2C_Uruguay_%28rear%29.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Fiat_Toro_2024_Volcano_in_Montevideo%2C_Uruguay_%28rear%29.jpg/960px-Fiat_Toro_2024_Volcano_in_Montevideo%2C_Uruguay_%28rear%29.jpg', page: 'https://commons.wikimedia.org/wiki/File:Fiat_Toro_2024_Volcano_in_Montevideo,_Uruguay_(rear).jpg', artist: 'NaBUru38', license: 'CC BY-SA 4.0' },
  ],
  'Toyota Corolla Cross': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/2020_Toyota_Corolla_Cross_1.8_ZSG10R_interior_%2820201113%29.jpg/500px-2020_Toyota_Corolla_Cross_1.8_ZSG10R_interior_%2820201113%29.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/2020_Toyota_Corolla_Cross_1.8_ZSG10R_interior_%2820201113%29.jpg/960px-2020_Toyota_Corolla_Cross_1.8_ZSG10R_interior_%2820201113%29.jpg', page: 'https://commons.wikimedia.org/wiki/File:2020_Toyota_Corolla_Cross_1.8_ZSG10R_interior_(20201113).jpg', artist: 'オーバードライブ83', license: 'CC BY-SA 4.0' },
    { label: 'Porta-malas', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/2020_Toyota_Corolla_Cross_1.8_ZSG10R_trunk_%2820201113%29.jpg/500px-2020_Toyota_Corolla_Cross_1.8_ZSG10R_trunk_%2820201113%29.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/2020_Toyota_Corolla_Cross_1.8_ZSG10R_trunk_%2820201113%29.jpg/960px-2020_Toyota_Corolla_Cross_1.8_ZSG10R_trunk_%2820201113%29.jpg', page: 'https://commons.wikimedia.org/wiki/File:2020_Toyota_Corolla_Cross_1.8_ZSG10R_trunk_(20201113).jpg', artist: 'オーバードライブ83', license: 'CC BY-SA 4.0' },
  ],
  'Honda HR-V': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/2022_Honda_HR-V_1.5_Turbo_RS_RV3_interior_%2820220405%29.jpg/500px-2022_Honda_HR-V_1.5_Turbo_RS_RV3_interior_%2820220405%29.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/2022_Honda_HR-V_1.5_Turbo_RS_RV3_interior_%2820220405%29.jpg/960px-2022_Honda_HR-V_1.5_Turbo_RS_RV3_interior_%2820220405%29.jpg', page: 'https://commons.wikimedia.org/wiki/File:2022_Honda_HR-V_1.5_Turbo_RS_RV3_interior_(20220405).jpg', artist: 'オーバードライブ83', license: 'CC BY-SA 4.0' },
  ],
  'Chevrolet Tracker': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Chevrolet_Tracker_2021_%28interior%29.png/500px-Chevrolet_Tracker_2021_%28interior%29.png', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Chevrolet_Tracker_2021_%28interior%29.png/960px-Chevrolet_Tracker_2021_%28interior%29.png', page: 'https://commons.wikimedia.org/wiki/File:Chevrolet_Tracker_2021_(interior).png', artist: 'Autosdeprimera', license: 'CC BY 3.0' },
    { label: 'Traseira', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Chevrolet_Tracker_2021_%28rear%29.png/500px-Chevrolet_Tracker_2021_%28rear%29.png', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Chevrolet_Tracker_2021_%28rear%29.png/960px-Chevrolet_Tracker_2021_%28rear%29.png', page: 'https://commons.wikimedia.org/wiki/File:Chevrolet_Tracker_2021_(rear).png', artist: 'Autosdeprimera', license: 'CC BY 3.0' },
  ],
  'Fiat Mobi': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Fiat_Mobi_1.0_Like_interior.jpg/500px-Fiat_Mobi_1.0_Like_interior.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Fiat_Mobi_1.0_Like_interior.jpg/960px-Fiat_Mobi_1.0_Like_interior.jpg', page: 'https://commons.wikimedia.org/wiki/File:Fiat_Mobi_1.0_Like_interior.jpg', artist: 'Heduardo55', license: 'CC0' },
    { label: 'Traseira', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Fiat_Mobi_Trekking_1.0_2021_in_Montevideo_%28back%29.jpg/500px-Fiat_Mobi_Trekking_1.0_2021_in_Montevideo_%28back%29.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Fiat_Mobi_Trekking_1.0_2021_in_Montevideo_%28back%29.jpg/960px-Fiat_Mobi_Trekking_1.0_2021_in_Montevideo_%28back%29.jpg', page: 'https://commons.wikimedia.org/wiki/File:Fiat_Mobi_Trekking_1.0_2021_in_Montevideo_(back).jpg', artist: 'NaBUru38', license: 'CC BY-SA 4.0' },
  ],
  'Fiat Cronos': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/2024_Fiat_Cronos_Precision_interior.jpg/500px-2024_Fiat_Cronos_Precision_interior.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/2024_Fiat_Cronos_Precision_interior.jpg/960px-2024_Fiat_Cronos_Precision_interior.jpg', page: 'https://commons.wikimedia.org/wiki/File:2024_Fiat_Cronos_Precision_interior.jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
    { label: 'Porta-malas', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/2024_Fiat_Cronos_1.3_GSE_S-Design_%28trunk%29.jpg/500px-2024_Fiat_Cronos_1.3_GSE_S-Design_%28trunk%29.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/2024_Fiat_Cronos_1.3_GSE_S-Design_%28trunk%29.jpg/960px-2024_Fiat_Cronos_1.3_GSE_S-Design_%28trunk%29.jpg', page: 'https://commons.wikimedia.org/wiki/File:2024_Fiat_Cronos_1.3_GSE_S-Design_(trunk).jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
    { label: 'Traseira', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/2024_Fiat_Cronos_1.3_GSE_S-Design_%28rear%29.jpg/500px-2024_Fiat_Cronos_1.3_GSE_S-Design_%28rear%29.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/2024_Fiat_Cronos_1.3_GSE_S-Design_%28rear%29.jpg/960px-2024_Fiat_Cronos_1.3_GSE_S-Design_%28rear%29.jpg', page: 'https://commons.wikimedia.org/wiki/File:2024_Fiat_Cronos_1.3_GSE_S-Design_(rear).jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
  ],
  'Volkswagen Virtus': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/2022_Volkswagen_Virtus_1.5_GT_%28India%29_interior.png/500px-2022_Volkswagen_Virtus_1.5_GT_%28India%29_interior.png', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/2022_Volkswagen_Virtus_1.5_GT_%28India%29_interior.png/960px-2022_Volkswagen_Virtus_1.5_GT_%28India%29_interior.png', page: 'https://commons.wikimedia.org/wiki/File:2022_Volkswagen_Virtus_1.5_GT_(India)_interior.png', artist: 'DriveSpark', license: 'CC BY 3.0' },
    { label: 'Traseira', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/2023_Volkswagen_Virtus_Topline_rear_20230520.jpg/500px-2023_Volkswagen_Virtus_Topline_rear_20230520.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/2023_Volkswagen_Virtus_Topline_rear_20230520.jpg/960px-2023_Volkswagen_Virtus_Topline_rear_20230520.jpg', page: 'https://commons.wikimedia.org/wiki/File:2023_Volkswagen_Virtus_Topline_rear_20230520.jpg', artist: 'Dairokkan9', license: 'CC BY-SA 4.0' },
  ],
  'Volkswagen Nivus': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Volkswagen_Nivus_Highline_%28Brazil%29_interior.png/500px-Volkswagen_Nivus_Highline_%28Brazil%29_interior.png', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Volkswagen_Nivus_Highline_%28Brazil%29_interior.png/960px-Volkswagen_Nivus_Highline_%28Brazil%29_interior.png', page: 'https://commons.wikimedia.org/wiki/File:Volkswagen_Nivus_Highline_(Brazil)_interior.png', artist: 'Garagem do Jabulas', license: 'CC BY 3.0' },
    { label: 'Traseira', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/2022_Volkswagen_Nivus_Highline_200_TSi_%28rear%29.jpg/500px-2022_Volkswagen_Nivus_Highline_200_TSi_%28rear%29.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/2022_Volkswagen_Nivus_Highline_200_TSi_%28rear%29.jpg/960px-2022_Volkswagen_Nivus_Highline_200_TSi_%28rear%29.jpg', page: 'https://commons.wikimedia.org/wiki/File:2022_Volkswagen_Nivus_Highline_200_TSi_(rear).jpg', artist: 'Just a Man', license: 'CC BY 4.0' },
  ],
  'Fiat Pulse': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/2023_Fiat_Pulse_Impetus_%28Colombia%29_interior.jpg/500px-2023_Fiat_Pulse_Impetus_%28Colombia%29_interior.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/2023_Fiat_Pulse_Impetus_%28Colombia%29_interior.jpg/960px-2023_Fiat_Pulse_Impetus_%28Colombia%29_interior.jpg', page: 'https://commons.wikimedia.org/wiki/File:2023_Fiat_Pulse_Impetus_(Colombia)_interior.jpg', artist: 'Autosdeprimera', license: 'CC BY 3.0' },
    { label: 'Traseira', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/2023_Fiat_Pulse_Impetus_%28Colombia%29_rear_view.jpg/500px-2023_Fiat_Pulse_Impetus_%28Colombia%29_rear_view.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/2023_Fiat_Pulse_Impetus_%28Colombia%29_rear_view.jpg/960px-2023_Fiat_Pulse_Impetus_%28Colombia%29_rear_view.jpg', page: 'https://commons.wikimedia.org/wiki/File:2023_Fiat_Pulse_Impetus_(Colombia)_rear_view.jpg', artist: 'Autosdeprimera', license: 'CC BY 3.0' },
  ],
  'Chevrolet S10': [
    { label: 'Interior', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Chevrolet_S10_LTZ_2026_Interior.jpg/500px-Chevrolet_S10_LTZ_2026_Interior.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Chevrolet_S10_LTZ_2026_Interior.jpg/960px-Chevrolet_S10_LTZ_2026_Interior.jpg', page: 'https://commons.wikimedia.org/wiki/File:Chevrolet_S10_LTZ_2026_Interior.jpg', artist: 'NeroRezend', license: 'CC0' },
  ],
  'Volkswagen Saveiro': [
    { label: 'Traseira', src500: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/VW_Saveiro_1.6_doble_cabina_2020_rear.jpg/500px-VW_Saveiro_1.6_doble_cabina_2020_rear.jpg', src960: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/VW_Saveiro_1.6_doble_cabina_2020_rear.jpg/960px-VW_Saveiro_1.6_doble_cabina_2020_rear.jpg', page: 'https://commons.wikimedia.org/wiki/File:VW_Saveiro_1.6_doble_cabina_2020_rear.jpg', artist: 'Maxi-carp-99', license: 'CC BY-SA 4.0' },
  ],
}

export const carGallery = (brand: string, model: string): GalleryPhoto[] => {
  const key = `${brand} ${model}`
  const main = CAR_PHOTOS[key]
  const extras = [...(GALLERY_MORE[key] ?? []), ...(GALLERY_EXTRAS[key] ?? [])]
  return main
    ? [{ ...main, source: main.source ?? 'Wikimedia Commons', label: 'Exterior' }, ...extras]
    : extras
}
