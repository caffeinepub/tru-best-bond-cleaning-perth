import ServiceTemplate from "../../components/ServiceTemplate";

export default function CarpetCleaning() {
  return (
    <ServiceTemplate
      metaTitle="Carpet Steam Cleaning Perth | Hot Water Extraction | Tru Best Bond Cleaning"
      metaDesc="Professional carpet steam cleaning in Perth by Tru Best Bond Cleaning. Hot water extraction removes deep dirt, stains and odours. 100% satisfaction guarantee. Call 0488841883."
      heading="Carpet Steam Cleaning Perth — Deep Clean, Fresh Results"
      subheading="Hot water extraction carpet cleaning that removes the deepest dirt, stains and odours. Required by most Perth property managers."
      image="/assets/generated/service-carpet-cleaning.dim_800x500.jpg"
      imageAlt="Professional carpet steam cleaning machine extracting deep dirt from beige carpet in a Perth home"
      description={
        <>
          <p>
            Dirty carpets are one of the most common reasons landlords take
            money from your bond. Even if your carpets look okay to the naked
            eye, a property manager can see deep-set dirt, stains, and odours
            that you miss every day. Tru Best Bond Cleaning Perth provides
            professional carpet steam cleaning that lifts out the toughest dirt
            and leaves your carpets looking and smelling fresh.
          </p>
          <p>
            We use hot water extraction, which is the gold standard for carpet
            cleaning. Our machines inject hot water and cleaning solution deep
            into the carpet fibres. Then they extract the water along with all
            the dirt, allergens, and bacteria. The result is a carpet that looks
            bright, feels clean, and is hygienically fresh. This method is
            recommended by most carpet manufacturers and required by many
            property managers as part of a proper bond clean.
          </p>
          <p>
            Our carpet steam cleaning service covers all carpet types including
            wool, nylon, polyester, and blended fibres. We treat stains
            individually before the main clean so even tough spots like red
            wine, coffee, pet stains, and mud get the best possible treatment.
            We use professional-grade cleaning solutions that are tough on
            stains but safe for your carpets and your family.
          </p>
          <p>
            After the clean, your carpets dry faster than you might think. We
            use high-powered extraction equipment that removes as much moisture
            as possible. In warm Perth conditions, carpets typically dry within
            3–6 hours. We recommend keeping windows open and fans running to
            speed up the drying time.
          </p>
          <p>
            Carpet steam cleaning paired with a full bond clean is the most
            effective way to guarantee you get your bond back. Most Perth
            property managers and landlords specifically require carpets to be
            professionally cleaned, not just vacuumed. We provide a receipt and
            a completion certificate so you have proof of the clean for your
            final inspection.
          </p>
        </>
      }
      included={[
        "Pre-vacuum of all carpeted areas",
        "Pre-treatment of stains and high-traffic zones",
        "Hot water extraction steam clean",
        "Deodorising treatment",
        "All carpet types covered",
        "Completion certificate provided",
      ]}
      priceItems={[
        { label: "1 Bedroom", price: "From $80" },
        { label: "2 Bedrooms", price: "From $120" },
        { label: "3 Bedrooms", price: "From $160" },
        { label: "4 Bedrooms", price: "From $200" },
        { label: "5+ Bedrooms", price: "Contact us" },
      ]}
    />
  );
}
