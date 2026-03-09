import ServiceTemplate from "../../components/ServiceTemplate";

export default function WindowCleaning() {
  return (
    <ServiceTemplate
      metaTitle="Window Cleaning Perth | Bond Clean Window Wash | Tru Best Bond Cleaning"
      metaDesc="Professional window cleaning in Perth for bond cleans. We clean glass, frames, tracks and sills inside and out. Streak-free results. Call 0488841883."
      heading="Window Cleaning Perth — Streak-Free, Inspection-Ready"
      subheading="We clean every window inside and out, including frames, tracks and sills, for a sparkling result that impresses any property manager."
      image="/assets/generated/service-window-cleaning.dim_800x500.jpg"
      imageAlt="Professional window cleaner using squeegee to clean large windows streak-free in a Perth home"
      description={
        <>
          <p>
            Clean windows make a huge difference to how a property looks, and
            dirty windows stand out in a final inspection. Dust, water spots,
            fingerprints, and grime on windows are an instant red flag for
            property managers. Tru Best Bond Cleaning Perth cleans your windows
            inside and out (where safely accessible) so they sparkle for your
            final inspection.
          </p>
          <p>
            Our window cleaning team uses professional squeegees, microfibre
            cloths, and a streak-free window cleaning solution. We clean the
            glass, the frames, the window tracks, and the window sills. Every
            window in your home gets the same careful treatment. We work
            systematically through the property so nothing is missed.
          </p>
          <p>
            For standard residential windows, we can clean inside and outside
            from ground level or low-access positions. For higher windows, we
            use extension poles to reach safely without ladders. We do not work
            at unsafe heights, so very high windows above the first floor may
            require specialist abseiling cleaners. We will let you know if that
            applies to your property when you book.
          </p>
          <p>
            Window tracks are often overlooked but they collect dust, dead
            insects, and grime. We clean the tracks thoroughly with a detailing
            brush and vacuum to remove all debris. This is the kind of detail
            that makes property managers happy and helps you get your bond back
            without dispute.
          </p>
          <p>
            Clean windows also let more light into the property, which makes the
            whole home look better during the inspection. A bright, well-lit
            property creates a positive impression and helps your landlord sign
            off on the final inspection quickly. Our window cleaning service is
            available as a standalone service or as part of your full bond
            cleaning package.
          </p>
        </>
      }
      included={[
        "All internal window glass cleaned",
        "External windows (ground level accessible)",
        "Window frames and tracks",
        "Window sills",
        "Fly screens (wipe down)",
        "Sliding door tracks",
      ]}
      priceItems={[
        { label: "1 Bedroom", price: "From $60" },
        { label: "2 Bedrooms", price: "From $90" },
        { label: "3 Bedrooms", price: "From $120" },
        { label: "4 Bedrooms", price: "From $150" },
        { label: "5+ Bedrooms", price: "Contact us" },
      ]}
    />
  );
}
