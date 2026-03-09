import ServiceTemplate from "../../components/ServiceTemplate";

export default function WallWashing() {
  return (
    <ServiceTemplate
      metaTitle="Wall Washing Perth | Bond Cleaning Wall Wash | Tru Best Bond Cleaning"
      metaDesc="Professional wall washing in Perth for bond cleaning. We remove scuffs, marks and grime using sugar soap without damaging paint. Book online or WhatsApp 0488841883."
      heading="Wall Washing Perth — Clean Walls, Happy Property Managers"
      subheading="We wash every wall in your rental property using sugar soap and specialist products to remove marks, scuffs and grime without damaging the paint."
      image="/assets/generated/hero-bond-cleaning.dim_1200x600.jpg"
      imageAlt="Professional wall washing service removing scuff marks and grime from painted walls in a Perth rental property"
      description={
        <>
          <p>
            Walls are easy to forget during a regular clean, but they show up
            clearly in a property inspection. Finger marks, scuff marks, crayon,
            grease splatters, and general grime build up on walls over the life
            of a tenancy. If your walls are not clean, the property manager will
            note it and you could lose bond money. Tru Best Bond Cleaning Perth
            provides thorough wall washing to make sure every wall in your home
            passes inspection.
          </p>
          <p>
            Our wall washing team uses the right products and techniques for
            every wall type. We use sugar soap for most painted walls, which is
            the Australian standard for removing grime without damaging the
            paint. For tougher marks and scuffs, we use specialist wall cleaning
            solutions that lift the mark without taking the paint with it. We
            are careful, methodical, and gentle with your walls.
          </p>
          <p>
            We wash walls from the top down to prevent drip marks. We pay
            special attention to high-traffic areas like hallways, near light
            switches, around door handles, and behind furniture spots. These are
            the areas property managers look at first. We also clean skirtings,
            cornices, and door frames as part of our wall washing service.
          </p>
          <p>
            Sometimes walls have marks that cannot be removed by cleaning alone.
            If that is the case, we will let you know before we start. We always
            assess the walls first and give you an honest report. We do not
            promise to remove paint damage or deep scratches, but we get every
            cleanable mark off every wall we treat.
          </p>
          <p>
            Wall washing is often included in our full bond cleaning package,
            but it is also available as a standalone service if you only need
            walls done. Many tenants book wall washing separately if they have
            young children who have drawn on the walls, or if they are moving
            out of an older property with years of built-up marks.
          </p>
        </>
      }
      included={[
        "Full wall surface wash (all rooms)",
        "Sugar soap treatment",
        "Scuff and mark removal",
        "Door frames and architraves",
        "Skirting board wash",
        "Light switch surrounds",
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
