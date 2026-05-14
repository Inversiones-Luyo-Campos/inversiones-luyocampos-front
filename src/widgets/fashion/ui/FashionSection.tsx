import { ProductCard } from '../../../entities/catalog/product/ui/ProductCard';

export const FashionSection = () => {
  return (
    <section className="py-24 px-12 max-w-[1920px] mx-auto bg-surface">
      <div className="flex flex-col mb-16">
        <h2 className="font-headline text-4xl md:text-5xl text-on-secondary-fixed mb-4">LO NUEVO EN MODA</h2>
        <div className="w-24 h-1 bg-on-primary-container"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <ProductCard
          imageAlt="Studio professional product photography of men's premium luxury navy blue cotton boxers displayed against a clean neutral grey background"
          imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuB0l-ikOapJ_wxQ_iR6QSTDbATDG7oXB4ewrC6y9F9UIWcx0mTtyAylsgI6fkTGoEPBeC6s-_w6T-Obn2Mmi1-K0aErWHMN_GCm5_858VU-9atnL7cDXvUMUS5dgP2Pj2WgNuC9CP13zrWRuA-ew_n1qLXm5_QLOqMyPHMK4CIFml1D70Gaq0uc8fmQYlT7Epi4Az5gImurUDpL7_WLpv7EX13lN3PNiL1oif_--Z3soReQyUdK_Ts19aiCyC5FwAnzFaWSIpQz6gQ"
          name="BÓXERS PREMIUM DE ALGODÓN"
          price="S/ 55.00"
        />
        <ProductCard
          imageAlt="Elegant close-up of a high-end silk lingerie set in deep charcoal lace on a minimalist stone platform under soft ambient studio lighting"
          imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBbQhw8-Anqc1J5sWw2EBuF5G_Jyzj1HvDVUvY2ilCJTn1I9Xarx_h2pB1tj1QLubtKfW842Ow0QDggvV12wRrqcYAV8lrcGEcsLE-yfGXuoyn4vNFrxfZyCvpai2V0yOv94-aWQAEsK2ysppYKzslyYeYMFSzii-ZnTkzbAAukMka-IYGbK9J9ayHKttx6AP11LHuQd1yAUtyI-RNo018xqmKSyVYjn6oQI3mXa_vuqBtWOCrQTu9VeUxF4-ZoGsxO6kaL-mYacJ0"
          name="CONJUNTO ENCAJE SEDUCTOR"
          price="S/ 120.00"
        />
        <ProductCard
          imageAlt="High-quality organic cotton sleepwear shirt in soft cream color neatly folded on a wooden bench with lifestyle morning light"
          imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuB4d-N5yzpCAfx7uWTwatF9rzmHV8VxyXZ08nNN7VnN2MeiITygvuoQNQn-qaf-RQGD4A7VJS5wYco4ZA1aZYnGzfQ92K0WFlD07lVCwejsjyl0KCisFqr99i2XOcF_WGxBcSqY3mcfAMaMjV7DocUMIliOSnHWkTOBZXwrfh7o9dfNy1C39dt7Vc8MxTFjv4TqmWwL3Gewt3Hkp-TKusS2SgPueKf2JBDxlgOsy3ZCOE9CQpOc1zhyFYruls0HlgYH1wUqRxkY744"
          name="PIJAMA DE ALGODÓN ORGÁNICO"
          price="S/ 89.00"
        />
        <ProductCard
          imageAlt="Luxury lifestyle shot of high-end lounge wear ensemble including a soft grey knit sweater and trousers on a minimal modern background"
          imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuAs3j_2BU2MDRC_k7Fy6LU0eRma0f9ougcwpwRx1OTt2NH9SkdjjPnU_eTLzrUd9qX0BCbz7n1nA30onwGikcwjkgLEIRZu55sqziLx2ypOEiPvpegUMJwpzuMSrW7DjwSg0Pr_rJ6W8UU-XhQ12R8SidLNYifwEhQ3oKiJTxshiIvuuYYqScsAmfwmABz86vyBV4QIfXJDDAF5vxQ3g0RESNEmkbuWUovcLWIQjlQrxMBEN2g4U0FmcOT2NRIEzyxVkeOKcLxQAv0"
          name="LOUNGEWEAR RELAX LUXE"
          price="S/ 145.00"
        />
      </div>
    </section>
  );
};
