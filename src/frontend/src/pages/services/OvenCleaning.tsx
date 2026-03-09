import ServiceTemplate from "../../components/ServiceTemplate";

export default function OvenCleaning() {
  return (
    <ServiceTemplate
      metaTitle="Professional Oven Cleaning Perth | Tru Best Bond Cleaning"
      metaDesc="Professional oven cleaning in Perth. We remove years of baked-on grease using dip-tank and steam methods. Includes stovetop and rangehood. Call 0488841883."
      heading="Oven Cleaning Perth — Spotless Every Time"
      subheading="We remove years of baked-on grease from your oven, stovetop and rangehood using professional dip-tank methods."
      image="/assets/generated/service-oven-cleaning.dim_800x500.jpg"
      imageAlt="Spotlessly clean oven interior after professional oven cleaning service in Perth home"
      description={
        <>
          <p>
            The oven is one of the hardest things to clean during a bond clean,
            and it is one of the first things a property manager checks.
            Baked-on grease, carbon deposits, and burnt food can build up over
            months or years of cooking. If the oven is not clean, your property
            manager will note it on the inspection report and deduct from your
            bond. Tru Best Bond Cleaning Perth takes the oven stress away
            completely.
          </p>
          <p>
            Our professional oven cleaning team uses a full dip-tank method or
            chemical-free steam cleaning depending on your oven type. We
            dismantle the oven racks, trays, and door glass panels. We soak them
            in our professional degreasing solution to break down years of
            baked-on grease. Then we scrub, rinse, and reassemble everything so
            your oven looks like it was just purchased.
          </p>
          <p>
            We clean every part of the oven: the interior cavity, door glass
            (inside and out), top grill element, bottom element cover, control
            knobs, and exterior casing. We also clean the stovetop including the
            gas burners or ceramic cooktop, drip trays, and the rangehood
            filters, exterior, and grease traps.
          </p>
          <p>
            A dirty rangehood or stovetop is just as likely to cost you bond
            money as a dirty oven. We treat the entire cooking zone as one unit
            and clean it all at once. This is why our oven cleaning service
            delivers results that regular household products just cannot match.
          </p>
          <p>
            You do not need to buy any special oven cleaners. You do not need to
            spend hours scrubbing. Our team brings all the professional
            equipment, chemicals, and tools. We do all the hard work so you can
            focus on packing and moving. Our oven cleaning service is available
            as a standalone service or as part of our full bond cleaning
            package. Booking it together with your bond clean saves you money
            and means our team can do everything in one visit.
          </p>
        </>
      }
      included={[
        "Oven interior, racks and tray cleaning",
        "Oven door glass (inside and out)",
        "Stovetop (gas or ceramic)",
        "Drip trays and burner covers",
        "Rangehood exterior, filters and grease traps",
        "Control panel and knobs",
      ]}
      priceItems={[
        { label: "Standard Oven", price: "From $60" },
        { label: "Oven + Stovetop", price: "From $80" },
        { label: "Full Cooking Zone", price: "From $100" },
        { label: "Double Oven", price: "Contact us" },
      ]}
    />
  );
}
