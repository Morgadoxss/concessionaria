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

export const carGallery = (brand: string, model: string): GalleryPhoto[] => {
  const key = `${brand} ${model}`
  const main = CAR_PHOTOS[key]
  const extras = GALLERY_EXTRAS[key] ?? []
  return main
    ? [{ ...main, source: main.source ?? 'Wikimedia Commons', label: 'Exterior' }, ...extras]
    : extras
}
