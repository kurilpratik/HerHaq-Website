/**
 * Advocacy (events) page data.
 *
 * HOW TO ADD GALLERY PHOTOS
 * -------------------------
 * 1. In Google Drive, right-click the image → Share → set General access to
 *    "Anyone with the link" (otherwise the image will not load on the site).
 * 2. Copy the link and paste it into the event's `gallery` array, e.g.
 *      "https://drive.google.com/file/d/1AbCdEf.../view?usp=sharing",
 *    Add as many links as you like, one per line, each in quotes with a comma.
 *    Plain image URLs (Cloudinary, /public paths) also work.
 *
 * PRESS RELEASE
 * -------------
 * Paste the press release link (Drive, Docs, etc.) into `pressRelease`.
 * Leave it as "" to hide the "View Press Release" button.
 */

/**
 * Turn a Google Drive share link (or bare file ID) into a URL that can be
 * used directly in an <img> tag. Non-Drive URLs are returned unchanged.
 */
export function driveImage(url, width = 1600) {
  if (!url) return "";
  const trimmed = url.trim();

  let id = null;
  const pathMatch = trimmed.match(/\/d\/([a-zA-Z0-9_-]{10,})/);
  const queryMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  if (pathMatch) id = pathMatch[1];
  else if (queryMatch) id = queryMatch[1];
  else if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) id = trimmed;

  if (!id) return trimmed;
  return `https://lh3.googleusercontent.com/d/${id}=w${width}`;
}

export const eventsData = [
  {
    // TODO: update date, thumbnail and description
    title: "Women at Work: Haq aur Haqeeqat",
    date: "Date TBD",
    category: "Charcha",
    image: "https://drive.google.com/file/d/1uOUFjhxZtq--R8KfJ7Jl0Hop-w3p9mNs/view?usp=drive_link",
    description:
      "In this Charcha, we examined the gap between the rights women are promised at work and the reality they face every day. Bringing together HR leaders, lawyers, and working women from across sectors, the conversation explored equal pay, maternity benefits, workplace safety, and what it will take to turn policy on paper into practice on the ground.",
    pressRelease: "https://drive.google.com/file/d/1TzjxIiErTQXSyr9vE5I76xVY9oTPslx8/view?usp=sharing",
    gallery: ["https://drive.google.com/file/d/1vvrPf3E5txHNQce6JLIu9K2KgqjTvHUB/view?usp=drive_link",
      "https://drive.google.com/file/d/1R5nEoKDZOCdq9tSdhoMYCzHivA8b_ABK/view?usp=drive_link",
      "https://drive.google.com/file/d/15ymjF0La2u9WLROqD2S_YsehClvnySau/view?usp=drive_link",
      "https://drive.google.com/file/d/1jj9HGI1tRErdmQKzEr1OoSikngzk8GRb/view?usp=drive_link",
      "https://drive.google.com/file/d/1uOUFjhxZtq--R8KfJ7Jl0Hop-w3p9mNs/view?usp=drive_link"
    ],
  },
  {
    // TODO: update date, thumbnail and description
    title: "Ladder Pe Chadna Hai: Women, Work & Making it to the Top",
    date: "Date TBD",
    category: "Charcha",
    image: "https://drive.google.com/file/d/1OHwcDpVrBNf8reDWjguxrTvP5bi_eXRB/view?usp=drive_link ",
    description:
      "In this Charcha, we spoke about the barriers women face on their way to leadership, from the broken rung at entry level to the glass ceiling at the top. Leaders from business, policy, and civil society shared their journeys, and discussed mentorship, sponsorship, and the structural changes organisations need to make so more women reach the top.",
    pressRelease: "https://drive.google.com/file/d/1cHyLGRF8KKCqdutKZGCQ0UR0QxlFBv_J/view?usp=sharing",
    gallery: ["https://drive.google.com/file/d/1OHwcDpVrBNf8reDWjguxrTvP5bi_eXRB/view?usp=drive_link",
      "https://drive.google.com/file/d/1E4ToARWVjCb8Jx6uqq8ze3gtx7HP5BsC/view?usp=drive_link",
      "https://drive.google.com/file/d/19y0_4unEBs6DfUAaixOCOvJqA5JSgd7-/view?usp=drive_link",
      "https://drive.google.com/file/d/1pD5BZCnX_wfMxFHpWLIb8kA-maYAWjZl/view?usp=drive_link",
      "https://drive.google.com/file/d/1844QCk7XE3mx4v90uypXOgW94F6B4l5N/view?usp=drive_link"
    ],
  },
  {
    title: "HAQ Summit 2025: Her Right To Roam",
    date: "1st November, 2025",
    category: "Summit",
    image:
      "https://res.cloudinary.com/dbjdfox1r/image/upload/f_auto,q_auto/v1763807087/HAQ_Summit_2025-min_ixhxmn.png",
    description:
      "In our second summit with 250+ attendees, we launched the report Between Stations: Women’s Everyday Negotiations of Mobility in the Delhi Metro, offering fresh insights into women’s daily experiences and safety in urban spaces. The event featured inspiring keynote addresses by Anjana Sinha (Retd. IPS) and Rakhee Gupta (IAS), alongside thought-provoking panels with leading public policy experts, academics, activists, and journalists.",
    pressRelease: "https://drive.google.com/file/d/1j7DFHPVjep0VzxHvUMfmgdbpKw7hbbR8/view?usp=sharing",
    gallery: [
      "https://drive.google.com/file/d/1iU47TjlDr72hkL43GfleQWt5_L7TNyu0/view?usp=sharing",
      "https://drive.google.com/file/d/1vMwLTWHsmZpsT-_CorIesLvrMUybCYqS/view?usp=sharing",
      "https://drive.google.com/file/d/1rjNA5BTsRd9ig6frWA1kQQu9dJ75EeYQ/view?usp=drive_link",
      "https://drive.google.com/file/d/1qUAj33O1d9WX9FQLSqq2VootgdkEvao8/view?usp=drive_link",
      "https://drive.google.com/file/d/108br5ThS-JlvtkRCIVZaFChtot29nV1Q/view?usp=drive_link",
      "https://drive.google.com/file/d/1ER9h_YbilAZsqqjIiIzjZ54xeBBGCH-S/view?usp=drive_link",
      "https://drive.google.com/file/d/1iCfj1PgzztkSQDmFrS-fMKX_tzl2Ljou/view?usp=drive_link"
    ],
  },
  {
    title: "Masculinity, Interrupted: Building Male Allyship",
    date: "1st August, 2025",
    category: "Charcha",
    image:
      "https://res.cloudinary.com/dbjdfox1r/image/upload/f_auto,q_auto/v1763807091/Masculinity_Interrupted_Building_Male_Allyship-min_mjbyoi.png",
    description:
      "In this Charcha, we explored how men, especially politicians, can champion women’s rights in politics and policy. With 175+ attendees, it featured Shri Pushpendra Saroj, the youngest MP in the Lok Sabha, and Shri Anish Gawande, National Spokesperson for NCP (Sharad Pawar).",
    pressRelease: "https://drive.google.com/file/d/1OAZPXT-eoizT_PRL2GI5wO5fZJ7ZRVmG/view?usp=sharing",
    gallery: [
      "https://drive.google.com/file/d/1RFwxzMaJEolOV5clCIxVnGstqWNXte_Q/view?usp=drive_link",
      "https://drive.google.com/file/d/1Z8RH1fBcTI3SaXjBlDCcRkzPbyfoKFou/view?usp=drive_link",
      "https://drive.google.com/file/d/1pGUCqNHJZwMBpFZPpZYntlif13MKfPtB/view?usp=drive_link",
      "https://drive.google.com/file/d/1Rspet08E_8BUDmx0pUtqMIOL13xZdcQW/view?usp=drive_link",
      "https://drive.google.com/file/d/1CslFT69N2fzoRLXfDbHOfU_3NjFuBkO1/view?usp=drive_link"
    ],
  },
  {
    title: "Data aur Adhikar: HAQ Charcha + Film Screening",
    date: "26th April, 2025",
    category: "Charcha",
    image:
      "https://res.cloudinary.com/dbjdfox1r/image/upload/f_auto,q_auto/v1763807946/Data_aur_Adhikar_HAQ_Charcha_Film_Screening-min_i5ntpt.png",
    description:
      "In this Charcha, we screened the powerful film TAAK, followed by a panel. With 130+ attendees, the discussion featured Tanushree Pandey, award-winning investigative journalist and documentary filmmaker, and Aaliya Waziri, advocate at the Delhi High Court.",
    pressRelease: "https://drive.google.com/file/d/1QwIDZEiytDUtg0wXL--7UcAifV275lOY/view?usp=sharing",
    gallery: [
      "https://drive.google.com/file/d/1ZWqTF269KHOxhrEU-CxSxnn6xCQRQUeC/view?usp=drive_link",
      "https://drive.google.com/file/d/1xbU-3Rdi22MENg_uELA5RTIs_7G3BIco/view?usp=drive_link",
      "https://drive.google.com/file/d/1PUNQDCsFadD2JY0xbjSuZmnKbdMBa7H7/view?usp=drive_link",
      "https://drive.google.com/file/d/1jzUpuF4at2DvsS8na1GIFgP8ZdeJXjVS/view?usp=drive_link",
      "https://drive.google.com/file/d/1_rsXBE7riANAgS9RTgvml0UO1-YgPPjc/view?usp=drive_link"
    ],
  },
  {
    title: "Kanoon Aur Hum: What Women Really Want",
    date: "9th March, 2025",
    category: "Charcha",
    image:
      "https://res.cloudinary.com/dbjdfox1r/image/upload/f_auto,q_auto/v1763807086/Kanoon_Aur_Hum_What_Women_Really_Want-min_htxxyn.png",
    description:
      "In this Charcha, we hosted Smriti Sharma, Head of Policy at Apple India. With 100+ attendees, the dialogue brought together corporate leaders and policymakers to address women’s struggles with unequal pay, limited leadership roles, and the need for policies that foster a more equitable workplace.",
    pressRelease: "https://drive.google.com/file/d/1U3MQEhtvqsZju-Zq_Te88ww87HoNGAr2/view?usp=sharing",
    gallery: [
      "https://drive.google.com/file/d/1vbq17imN_Ch-t3eSdw5fGNU4OL_ocO19/view?usp=drive_link",
      "https://drive.google.com/file/d/1k4cF6c2p82MO7tWB9TKX_1MQ-qgCirjz/view?usp=drive_link",
      "https://drive.google.com/file/d/16-4baAbdaDY_vzR17J3FUUo9DQ45k5d1/view?usp=drive_link",
      "https://drive.google.com/file/d/1sxpczBgQNgy-4Lv_oaMe4ixQxLBI8ma7/view?usp=drive_link",
      "https://drive.google.com/file/d/19ADC3IbL6KZA4Gm8veQ63acxjMpomGmf/view?usp=drive_link"
    ],
  },
  {
    title: "HAQ Summit 2024: Digital Safety of Women",
    date: "30th November, 2024",
    category: "Summit",
    image:
      "https://res.cloudinary.com/dbjdfox1r/image/upload/f_auto,q_auto/v1763807085/HAQ_Summit_2024_Digital_Safety_of_Women-min_k6olxk.png",
    description:
      "In our first summit with 200+ attendees, we launched the report Digital Battlegrounds and hosted panels on policy, allyship, and women’s voices online. Speakers like Aditi Jha, Rituparna Chatterjee, and Anish Gawande shared powerful insights on tackling online abuse and creating safer digital spaces for women.",
    pressRelease: "",
    gallery: [
      "https://drive.google.com/file/d/12k2Bg4mdjc2Qq6xW-R05sOMUjhVFxIRD/view?usp=drive_link",
      "https://drive.google.com/file/d/17ye6d32B_3DcQUPowwMhg61-mWJGlZUl/view?usp=drive_link",
      "https://drive.google.com/file/d/1JjHoU2r6S3KYzWtmjORFsUARbnwS7tVh/view?usp=drive_link",
      "https://drive.google.com/file/d/1mJ-Xb7PYh-6ag2xn3ZugciDiqu5M6syh/view?usp=drive_link",
      "https://drive.google.com/file/d/1gr8nDR4XCT2GU8Qx3PTKhRwgex5wIjZT/view?usp=drive_link",
      "https://drive.google.com/file/d/1Ftu2i4YCJ2hr-6pKYlpYGr-Wy43Gvl6T/view?usp=drive_link",
      "https://drive.google.com/file/d/19-QTqPXN-P9Zs3_u9JN_rs0YPeKFkMHS/view?usp=drive_link"
    ],
  },
  {
    title: "POSH Workshop",
    date: "18th March, 2023",
    category: "Workshop",
    image: "/event/posh.jpg",
    description:
      "In partnership with PSA, we organised a session with over 80 youth leaders and influencers. The session was about building safer and more inclusive workplaces, and understanding the Prevention of Sexual Harassment Act. Through interactive discussions and real life experiences, we gave young leaders the tools to advocate for gender inclusive spaces.",
    pressRelease: "",
    gallery: [
      "https://drive.google.com/file/d/1aItBNznpZ8U8ca0-vZPjin28ZrVtI-J7/view?usp=drive_link",
      "https://drive.google.com/file/d/15JPaQz8txT60iQa-vCNEfgmtL4HUD18I/view?usp=drive_link",
      "https://drive.google.com/file/d/1zWH_By1JnWOmHN7qi2klneaAz3Dm1DCQ/view?usp=drive_link",
      "https://drive.google.com/file/d/1MFA4i_nUxD6CAAFONOqwH35SalAvIBrv/view?usp=drive_link",
      "https://drive.google.com/file/d/1hrPv2VK9dUPy-bc_0QH5Z1uMNxEnctVA/view?usp=drive_link"
    ],
  },
];
