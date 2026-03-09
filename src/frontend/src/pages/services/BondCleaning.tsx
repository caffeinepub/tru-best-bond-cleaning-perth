import ServiceTemplate from "../../components/ServiceTemplate";

export default function BondCleaning() {
  return (
    <ServiceTemplate
      metaTitle="Bond Cleaning Perth | Professional End of Lease Cleaning | Tru Best"
      metaDesc="Professional bond cleaning in Perth by Tru Best Bond Cleaning. 100% bond back guarantee. We follow the REIWA checklist for every property. Book online or WhatsApp 0488841883."
      heading="Bond Cleaning Perth — Get Your Full Bond Back"
      subheading="Professional end of lease cleaning that meets REIWA standards. We guarantee your property manager signs off."
      image="/assets/generated/hero-bond-cleaning.dim_1200x600.jpg"
      imageAlt="Professional bond cleaning team doing a thorough end of lease clean in a Perth rental property"
      description={
        <>
          <p>
            Bond cleaning is the most important clean you will ever do in a
            rental property. When you move out, your property manager does a
            full inspection. They compare the home's condition to the ingoing
            condition report. If the place is not spotlessly clean, they take
            money from your bond to fix it. That is why getting a professional
            bond clean is so important. Tru Best Bond Cleaning Perth gets your
            home ready for the final inspection so you get every dollar of your
            bond back.
          </p>
          <p>
            Our team works through every room from top to bottom. We wipe down
            every wall, scrub every surface, and make sure nothing is missed. We
            clean the kitchen from the inside of the oven to the top of the
            rangehood. We scrub bathrooms and toilets until they shine. We
            vacuum and mop every floor. We clean inside and outside of
            cupboards. We dust ceiling fans, light fittings, and air
            conditioning vents. We wipe skirting boards, window sills, and door
            frames.
          </p>
          <p>
            We follow the Real Estate Institute of WA (REIWA) cleaning checklist
            so property managers are happy. Our cleaners are trained,
            experienced, and know exactly what agents look for. We bring all our
            own professional cleaning equipment and products. You do not need to
            supply anything.
          </p>
          <p>
            What sets us apart is our bond back guarantee. If your property
            manager finds something we missed, we come back and fix it for free.
            We stand behind our work 100%. Our customers trust us because we
            deliver consistent results every single job.
          </p>
          <p>
            Bond cleaning in Perth does not have to be stressful. You focus on
            your move. We handle the clean. Book online today or WhatsApp us on
            0488 841 883 for a free quote within minutes. We cover all Perth
            suburbs including the CBD, southern suburbs, northern suburbs, and
            the eastern corridor. No job is too big or too small. We do
            apartments, townhouses, houses, and large family homes.
          </p>
        </>
      }
      included={[
        "Full kitchen clean (oven, stovetop, rangehood, benches, cupboards)",
        "Bathroom and toilet scrub",
        "All floors vacuumed and mopped",
        "Walls spot-cleaned",
        "Windows (inside)",
        "Skirting boards and door frames",
        "Ceiling fans and light fittings",
        "Wardrobe interiors",
        "Air vent dusting",
      ]}
      priceItems={[
        { label: "1 Bedroom Unit", price: "From $220" },
        { label: "2 Bedroom Home", price: "From $280" },
        { label: "3 Bedroom Home", price: "From $380" },
        { label: "4 Bedroom Home", price: "From $480" },
        { label: "5+ Bedrooms", price: "Contact us" },
      ]}
    />
  );
}
