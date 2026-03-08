"use client";

import { useState, useRef, useCallback } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";

type MenuItem = {
  nameKey: string;
  descKey: string;
  price: string;
  image: string;
  alt: string;
};

const COFFEE_ITEMS: MenuItem[] = [
  {
    nameKey: "cloudMacchiato",
    descKey: "cloudMacchiatoDesc",
    price: "6.50",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQjCAvNkrYfIUZO_gPrIhRQHHmyV1IMvIhA5WvIBJidYHJOrH4k-UJ_GvFWfTqRVN1kZ5SLCevglf1duyFcDECdRtF-OFLVScayTWhbYGlgU353XSxEd0N0Qp9OpLlq6j4cbET_W_PXFrcwAZIXU3LjOgni1sbsKSr4FwE14acQX1dKsZA2cIMq9iJgBbltDsBJs6h47SPKtmsupOT46-01ddwNU9I-V2gZ9bV4juHQ5W1e3nhWXfos3mnZDvDUkPWSCqyemT8iCAC",
    alt: "Bulut Macchiato",
  },
  {
    nameKey: "altitudeColdBrew",
    descKey: "altitudeColdBrewDesc",
    price: "5.75",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBntg5jro6yQ6l72ylhPJYbA5kkOehj7TbOGIZPSsEcjmlBGJUmSwd-uLl8haRhPrNZK-_qed53fcCuaWXv4uh-o0vm_XajzJRa1jGMJy4lCRfjy9ev-mmtFT7-TEw11LTRxPGYlxMC2RQkds1DYL2aeT_hr5hIMTSHPnm4N8nAlg4b9q0WN4sx7zY41J6nS_q9BvhSm8EvOxqaL2des8ZkfFANCgzXY5hzrJvRuSTPJ3g_SJXHIEGVhPKOoYBpyGJOniFF0YZ-waR6",
    alt: "Rakım Soğuk Demleme",
  },
  {
    nameKey: "handPourV60",
    descKey: "handPourV60Desc",
    price: "7.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDboIH04TD0Bu2sh0dj58GWFOEmdzME0DKqgtHRN8wotgb75jKitjfH5C0CvLhZW3h9W-cIdrMjzHWI2KlYDl5KmJhFNcfJhaC6VCZL1jCYoY6BMAU1xuwurbtdrZ_GTCWkxINvPGIMo2OayIZHiQt1IgmSulYS7emPw3LwLP1MetOLDLe5mypfPywByYecxqqJ9A6AojiXPV0GYSOlUMlMmcqx6xwPYbZxybLMhOKf508di_mm1MEbBZKsAFN0uwdjThLABOmp3NbW",
    alt: "El Demleme V60",
  },
  {
    nameKey: "velvetEspresso",
    descKey: "velvetEspressoDesc",
    price: "4.25",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCpkEiOlBYQb7y-Q-LJr1dCvjTnAiO_LRTmZckTO3OnVNMOFFSp0lQ2HmFbyG7Qcb9ePyLpVXDQyhz3rISvybXY8usdcMgob95ld1yGn-gsNQqalTN-p1IZkx_ojSq-NexQ6k6teg8Bwrfy4_HM8-VSj3KkTJIch379pQsB8bVpecpNWnRaCAmfij78_it7si8lIBXx_gIER2eFcPv73pR3Uh6rZSwyjtZxX2biPUSRkoNpWDeVY2iNLcmn7akGKD06f94J3CMaSLdB",
    alt: "Kadife Espresso",
  },
  {
    nameKey: "flatWhite",
    descKey: "flatWhiteDesc",
    price: "6.00",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=160&h=160&fit=crop",
    alt: "Flat White",
  },
  {
    nameKey: "cortado",
    descKey: "cortadoDesc",
    price: "5.25",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=160&h=160&fit=crop",
    alt: "Cortado",
  },
  {
    nameKey: "americano",
    descKey: "americanoDesc",
    price: "4.50",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=160&h=160&fit=crop",
    alt: "Americano",
  },
  {
    nameKey: "cappuccino",
    descKey: "cappuccinoDesc",
    price: "5.75",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=160&h=160&fit=crop",
    alt: "Cappuccino",
  },
  {
    nameKey: "latte",
    descKey: "latteDesc",
    price: "6.25",
    image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=160&h=160&fit=crop",
    alt: "Latte",
  },
  {
    nameKey: "mocha",
    descKey: "mochaDesc",
    price: "6.75",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=160&h=160&fit=crop",
    alt: "Mocha",
  },
  {
    nameKey: "turkishCoffee",
    descKey: "turkishCoffeeDesc",
    price: "4.00",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=160&h=160&fit=crop",
    alt: "Türk Kahvesi",
  },
  {
    nameKey: "affogato",
    descKey: "affogatoDesc",
    price: "7.50",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=160&h=160&fit=crop",
    alt: "Affogato",
  },
];

const PASTRY_ITEMS: MenuItem[] = [
  {
    nameKey: "croissant",
    descKey: "croissantDesc",
    price: "4.50",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=160&h=160&fit=crop",
    alt: "Kruvasan",
  },
  {
    nameKey: "painAuChocolat",
    descKey: "painAuChocolatDesc",
    price: "5.00",
    image: "https://images.unsplash.com/photo-1623334044303-241021148842?w=160&h=160&fit=crop",
    alt: "Çikolatalı Kruvasan",
  },
  {
    nameKey: "almondCroissant",
    descKey: "almondCroissantDesc",
    price: "5.50",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=160&h=160&fit=crop",
    alt: "Bademli Kruvasan",
  },
  {
    nameKey: "chocolateBrownie",
    descKey: "chocolateBrownieDesc",
    price: "5.25",
    image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=160&h=160&fit=crop",
    alt: "Çikolatalı Browni",
  },
  {
    nameKey: "cheesecake",
    descKey: "cheesecakeDesc",
    price: "7.00",
    image: "https://images.unsplash.com/photo-1533134242443-d4dd2157970a?w=160&h=160&fit=crop",
    alt: "Cheesecake",
  },
  {
    nameKey: "tiramisu",
    descKey: "tiramisuDesc",
    price: "7.50",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=160&h=160&fit=crop",
    alt: "Tiramisu",
  },
  {
    nameKey: "lemonTart",
    descKey: "lemonTartDesc",
    price: "6.00",
    image: "https://images.unsplash.com/photo-1608039829571-451a0c4a4a8a?w=160&h=160&fit=crop",
    alt: "Limonlu Tart",
  },
  {
    nameKey: "cinnamonRoll",
    descKey: "cinnamonRollDesc",
    price: "4.75",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=160&h=160&fit=crop",
    alt: "Tarçınlı Rulo",
  },
  {
    nameKey: "bananaBread",
    descKey: "bananaBreadDesc",
    price: "4.25",
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=160&h=160&fit=crop",
    alt: "Muzlu Ekmek",
  },
  {
    nameKey: "carrotCake",
    descKey: "carrotCakeDesc",
    price: "6.25",
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=160&h=160&fit=crop",
    alt: "Havuçlu Kek",
  },
  {
    nameKey: "pistachioBaklava",
    descKey: "pistachioBaklavaDesc",
    price: "6.50",
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=160&h=160&fit=crop",
    alt: "Antep Fıstıklı Baklava",
  },
  {
    nameKey: "chocolateEclair",
    descKey: "chocolateEclairDesc",
    price: "5.75",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=160&h=160&fit=crop",
    alt: "Çikolatalı Ekler",
  },
];

const TEA_ITEMS: MenuItem[] = [
  {
    nameKey: "earlGrey",
    descKey: "earlGreyDesc",
    price: "3.50",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=160&h=160&fit=crop",
    alt: "Earl Grey",
  },
  {
    nameKey: "greenTea",
    descKey: "greenTeaDesc",
    price: "3.75",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=160&h=160&fit=crop",
    alt: "Yeşil Çay",
  },
  {
    nameKey: "chamomile",
    descKey: "chamomileDesc",
    price: "3.25",
    image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=160&h=160&fit=crop",
    alt: "Papatya Çayı",
  },
  {
    nameKey: "peppermint",
    descKey: "peppermintDesc",
    price: "3.25",
    image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=160&h=160&fit=crop",
    alt: "Nane Çayı",
  },
  {
    nameKey: "masalaChai",
    descKey: "masalaChaiDesc",
    price: "5.00",
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=160&h=160&fit=crop",
    alt: "Masala Chai",
  },
  {
    nameKey: "jasmineTea",
    descKey: "jasmineTeaDesc",
    price: "4.00",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=160&h=160&fit=crop",
    alt: "Yasemin Çayı",
  },
  {
    nameKey: "rooibos",
    descKey: "rooibosDesc",
    price: "3.75",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=160&h=160&fit=crop",
    alt: "Rooibos",
  },
  {
    nameKey: "oolong",
    descKey: "oolongDesc",
    price: "4.25",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=160&h=160&fit=crop",
    alt: "Oolong",
  },
  {
    nameKey: "whiteTea",
    descKey: "whiteTeaDesc",
    price: "4.50",
    image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=160&h=160&fit=crop",
    alt: "Beyaz Çay",
  },
  {
    nameKey: "matchaLatte",
    descKey: "matchaLatteDesc",
    price: "6.00",
    image: "https://images.unsplash.com/photo-1536256262053-4c21ca1e8b2b?w=160&h=160&fit=crop",
    alt: "Matcha Latte",
  },
  {
    nameKey: "turmericTea",
    descKey: "turmericTeaDesc",
    price: "4.75",
    image: "https://images.unsplash.com/photo-1589647363585-f4a7d38770b2?w=160&h=160&fit=crop",
    alt: "Zerdeçal Çayı",
  },
  {
    nameKey: "fruitInfusion",
    descKey: "fruitInfusionDesc",
    price: "3.50",
    image: "https://images.unsplash.com/photo-1556679343-c7306c6916cf?w=160&h=160&fit=crop",
    alt: "Meyve İnfüzyonu",
  },
];

const ITEMS_PER_PAGE = 4;
const CATEGORY_ITEMS: Record<TabKey, MenuItem[]> = {
  coffee: COFFEE_ITEMS,
  pastries: PASTRY_ITEMS,
  tea: TEA_ITEMS,
};

type TabKey = "coffee" | "pastries" | "tea";

function MenuItemCard({
  item,
  t,
}: {
  item: MenuItem;
  t: Dictionary;
}) {
  return (
    <div className="flex items-center gap-6 group">
      <div className="size-20 bg-[#8b1811]/5 rounded-full flex items-center justify-center overflow-hidden shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.alt}
          className="w-full h-full object-cover grayscale-0 md:grayscale md:group-hover:grayscale-0 transition-all"
        />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-baseline mb-1">
          <h4 className="text-lg font-bold text-[#272856]">
            {t.menu.items[item.nameKey as keyof typeof t.menu.items]}
          </h4>
          <span className="font-bold text-[#8b1811]">
            {t.menu.price}
            {item.price}
          </span>
        </div>
        <p className="text-sm text-slate-500 italic">
          {t.menu.items[item.descKey as keyof typeof t.menu.items]}
        </p>
      </div>
    </div>
  );
}

export function MenuSection({ t }: { t: Dictionary }) {
  const [activeTab, setActiveTab] = useState<TabKey>("coffee");
  const [page, setPage] = useState(0);

  const items = CATEGORY_ITEMS[activeTab];
  const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);
  const visibleItems = items.slice(
    page * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  const goToPage = useCallback(
    (newPage: number) => {
      setPage((p) => {
        const next = Math.max(0, Math.min(newPage, totalPages - 1));
        return next;
      });
    },
    [totalPages]
  );

  const dragStartX = useRef<number | null>(null);
  const dragEndX = useRef<number | null>(null);

  const handleSwipeEnd = useCallback(() => {
    if (dragStartX.current == null || dragEndX.current == null) return;
    const diff = dragStartX.current - dragEndX.current;
    const threshold = 50;
    if (diff > threshold)
      setPage((p) => Math.min(p + 1, totalPages - 1));
    else if (diff < -threshold)
      setPage((p) => Math.max(0, p - 1));
    dragStartX.current = null;
    dragEndX.current = null;
  }, [totalPages]);

  const handleTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.targetTouches[0].clientX;
    dragEndX.current = null;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    dragEndX.current = e.targetTouches[0].clientX;
  };
  const handleTouchEnd = handleSwipeEnd;

  const handleMouseDown = (e: React.MouseEvent) => {
    dragStartX.current = e.clientX;
    dragEndX.current = null;
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (dragStartX.current != null) dragEndX.current = e.clientX;
  };
  const handleMouseUp = () => {
    handleSwipeEnd();
  };

  const handleTabChange = (key: TabKey) => {
    setActiveTab(key);
    setPage(0);
  };

  const tabs: { key: TabKey }[] = [
    { key: "coffee" },
    { key: "pastries" },
    { key: "tea" },
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-20 py-24 bg-[#f8f7f6]" id="menu">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-3 text-[#272856]">
          {t.menu.title}
        </h2>
        <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto mb-8">
          {t.menu.promo}
        </p>
        <div className="flex justify-center gap-8 border-b border-[#8b1811]/10 flex-wrap">
          {tabs.map(({ key }) => (
            <button
              key={key}
              type="button"
              onClick={() => handleTabChange(key)}
              className={`pb-4 font-medium transition-colors ${
                activeTab === key
                  ? "text-[#8b1811] font-bold border-b-2 border-[#8b1811]"
                  : "text-slate-500 hover:text-[#8b1811]"
              }`}
            >
              {t.menu.tabs[key]}
            </button>
          ))}
        </div>
      </div>

      <div
        className="relative overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div
          key={`${activeTab}-${page}`}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 animate-menu-in"
        >
          {visibleItems.map((item) => (
            <MenuItemCard key={item.nameKey} item={item} t={t} />
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-12">
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page === 0}
            aria-label="Önceki sayfa"
            className="size-10 rounded-full border border-[#8b1811]/30 flex items-center justify-center text-[#8b1811] hover:bg-[#8b1811]/5 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <svg
              className="size-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goToPage(i)}
                className={`size-2.5 rounded-full transition-colors ${
                  page === i
                    ? "bg-[#8b1811] w-6"
                    : "bg-[#8b1811]/30 hover:bg-[#8b1811]/50"
                }`}
                aria-label={`Sayfa ${i + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page >= totalPages - 1}
            aria-label="Sonraki sayfa"
            className="size-10 rounded-full border border-[#8b1811]/30 flex items-center justify-center text-[#8b1811] hover:bg-[#8b1811]/5 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <svg
              className="size-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
