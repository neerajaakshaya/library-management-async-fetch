import { BookCategory, CatalogBook } from '../types/library';

export const WEATHER_API_CONFIG = {
  endpoint: '',
  apiKey: '',
};

export const AVATAR_READER_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrB_r62zLPjLTyjD5Cx3rW6DaeND0KdFypbExUyXC42i6HZsMhX0UiBI5LttHaGd9Xic-Ug-N2KJl9mMGKVnVM94xV0oOa1chS0ozzrB3V185gInEi53F7hX0C0Gn_mgjU1DZzuuVXavFMM3a5OISDYqsc_s3j4veTin4F8MvKoA71Hn4cDv3BsOQDpRZQqmu4CcU4OFB-dS5iyAT9L4OnG-bb3Mn23CScPIdjMq0U6lK9cPcRW4_g';

export const HERO_LIBRARY_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAm7HGlUHk4d52G-AclOXTnCn3QFtzBX-2f60_5SnGiwhR7zpFRIdUkAv8vQOrAOkqhYfuCvOqQcDPAJcWqcy9Kxkx643bbUHTn2653AEB1nGlgKU1I0Rgtsg5oEm_EK-UDP_PztPPBuSEFWxUp2y1tt2Z3TwXRcAswwcnQeHGmar-_9AVXS4tMIcVAFXXyDGJxe9hzC8BAkxAChAlTkgJZC-KWiqtmHLAjjW4dDWsWNq8pzxDB';

export const CATALOG_CATEGORIES: BookCategory[] = [
  'All',
  'Programming',
  'Design',
  'Architecture',
  'Data Science',
  'Fiction',
];

export const INITIAL_CATALOG_BOOKS: CatalogBook[] = [
  {
    id: 'bk-1',
    title: 'Clean Architecture',
    author: 'Robert C. Martin',
    category: 'Programming',
    available: true,
    year: 2017,
    isbn: '978-0134494166',
    shelf: 'CS-A4',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrA5WMlXadsLcwqAHNwqNf_2_015NJ9xowUQsoQfJ9bGnVJ9RhoaE5CZi6sNTHpy8p3-VNcC5_RKggSi-B_LgqU40tr_opY_arR32HKAfC6svCVg5xhr7r4sCJIKLOqwvMjJhTZ7P6-ifGMWNVH9XhncHzDB_1EhUdFtiNf818FrXIVg3nLcDJihwzfJg-QCaptpM1ULxDplmUaoI0JPCn9TQ8INiVkULUraODiuGcs7S9IOIpQtG52IrcU',
    synopsis:
      'A practical guide to software structure, component boundaries, and maintainable system design.',
  },
  {
    id: 'bk-2',
    title: 'Grid & Editorial Systems',
    author: 'Josef Muller-Brockmann',
    category: 'Design',
    available: true,
    year: 2021,
    isbn: '978-3721201451',
    shelf: 'DS-B2',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrA1wq344cLRJbl5Z9Uq8Lk_d7zVmiDq6P5w6LkX7blIzs3mVxKNfqUx5ZgShYQ1oBrIFa7f6t1Gon7EEB6GQWfFrY4qvx47I5xTmWJzryv6kMej-WAUzA6TozX08DD0NBTc5egtJMzkBL-LCVf8XA6eRkNZXs-xW0wusDRJnWPHjQVASm5YaHeqiUD1K8esmjnYIlvXeR4FpLnWh_hvQ7aSSmnWmN4yKDoQnQPqZkbvO-J8MPqkq0pDaLNj-kLn',
    synopsis:
      'Foundational principles of modular typography, proportion, and Swiss editorial grids.',
  },
  {
    id: 'bk-3',
    title: 'Asynchronous JavaScript',
    author: 'Trevor Burnham',
    category: 'Programming',
    available: false,
    year: 2023,
    isbn: '978-1937785277',
    shelf: 'CS-C1',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrBdgFd9Atw5mMjZZJ91WqyGtjJ1SZ_jiQ8rlFkhd_owe0hmyXS589CtN9n7954ybN8n0cHgDnLJtsbnTzaBSJMIPBe66x8S-nvLnkyWf5hvSIiDvSYu8kohIsCh3dSmXY_zxy1qAbUF8xm_vWyt2Vx5ijI4GysQLmqQuQnhhu-FObOokKQdnvFxjm4IGgtkFbmiE66veSGjpfqXyiwJxo8vKAr74F8VPMTWNnFUabf6HimTJXcAdes',
    synopsis:
      'Deep dive into event loops, Promises, async/await patterns, and resilient Fetch workflows.',
  },
  {
    id: 'bk-4',
    title: 'The Desert Archive',
    author: 'Laila Al-Mansoor',
    category: 'Fiction',
    available: true,
    year: 2022,
    isbn: '978-0593356159',
    shelf: 'FC-D8',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrDKVFNSpul7n5vJ3cL-M8l_bFLHaTvGrS1oJdX50PHKJ84JL5vsI0L9TBTurl3GB2slgbmhasCOKAi30zYhf0CqCFZXVqOlPBvfBLFrrzCUh0Tk73rNjlhlzJrQZ4AZGdkjDvEkP1ukh-9kkxsz2YWOwm5UcH9-qtbJKt8wQnAY3QFLjE4cUNUXbclxvlBlBr35pwe0qmsl32yCmeSN-MS7rdlZCpewEaxm3dG2matOvZ-jg3hZu-cpjDoTnA',
    synopsis:
      'A speculative novel following a cartographer preserving lost manuscripts beneath shifting dunes.',
  },
  {
    id: 'bk-5',
    title: 'Visualizing Data Stories',
    author: 'Nadia Bremer',
    category: 'Data Science',
    available: true,
    year: 2024,
    isbn: '978-1492089124',
    shelf: 'DA-E3',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrCw8sIYPy5O47krP0-uRsotlU5FbA40uCS41vi7qqp4AlGXvyJOJoS1YQRV3fsxLyY9WsFx7AHIgeY9ehxbatIEsMgk3iQ39LCnyeTs_sC1pvQOPHMtPsardp8CPEQK2el_cnX5yTM601CMS3vMsKWjODIaUVxptn-sqRCpcnnwFoMCmd8gbVn88UklSrNkoIKHBvFTWBm0cuT71vEJhHUniuJPKxp4oNqJIbIbxZEPMkjHs0R4CY4fjshMhw',
    synopsis:
      'Techniques for transforming raw datasets into clear, honest, and memorable visual narratives.',
  },
  {
    id: 'bk-6',
    title: 'Civic Library Architecture',
    author: 'Henrik Lindqvist',
    category: 'Architecture',
    available: true,
    year: 2020,
    isbn: '978-0300245813',
    shelf: 'AR-F1',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrB1rZE3oEJ85yhfh9VRBeLMvb0hynkuW4dkX2mjS_m7RtAxSRLmnNldK6Qtyp9VK5dgzUEOkfTL1YYVNfvmaEGUIas7gyeXVUIgqnmakfH2PfQpE92pGwRElensc3TE5KUrf9KZCwiKwWuLxOOrAg78n4IpxltSD1D9jNJoEA_S-NaZyYRBscvyb5tat0LVYG-sHSVY_aGiiDXNQ3oOyeI046_OKWUJdLs2h8hPkMywgMD-QaQSdO901R0JvHmY6Bg',
    synopsis:
      'An illustrated survey of daylighting, timber reading halls, and public knowledge spaces.',
  },
];
