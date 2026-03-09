import ServiceTemplate from "../../components/ServiceTemplate";

export default function BathroomKitchen() {
  return (
    <ServiceTemplate
      metaTitle="Bathroom & Kitchen Deep Clean Perth | Bond Cleaning | Tru Best"
      metaDesc="Professional bathroom and kitchen deep cleaning in Perth. We remove mould, limescale, grease and soap scum for a spotless bond inspection result. Call 0488841883."
      heading="Bathroom & Kitchen Deep Clean Perth — Inspection-Perfect Results"
      subheading="We deep clean your bathroom and kitchen to the highest inspection standards, removing mould, limescale, grease and soap scum completely."
      image="/assets/generated/service-bathroom-cleaning.dim_800x500.jpg"
      imageAlt="Sparkling clean modern bathroom after professional deep cleaning service in a Perth rental property"
      description={
        <>
          <p>
            The bathroom and kitchen are the two rooms that get the most
            scrutiny in a bond inspection. Property managers spend more time in
            these rooms than anywhere else in the house. Mould in the grout,
            limescale on taps, grease on the rangehood, and soap scum on shower
            screens are all grounds for bond deductions. Tru Best Bond Cleaning
            Perth delivers a deep clean in these two rooms that meets the
            highest inspection standards.
          </p>
          <p>
            Our bathroom deep clean tackles every surface with
            professional-grade products. We remove mould and mildew from all
            tile grout using a specialist mould killer. We descale shower heads,
            taps, and basin fittings using an acidic descaler that removes
            calcium and limescale buildup. We clean shower screens with a
            streak-free glass cleaner. We scrub the toilet bowl, cistern, seat,
            lid, and base. We clean the vanity, mirrors, towel rails, and
            exhaust fans. We mop the floor and clean the drain.
          </p>
          <p>
            In the kitchen, we clean every surface from the top of the overhead
            cupboards to the floor. We clean the inside and outside of all
            cupboards and drawers. We wipe down benchtops with a food-safe
            antibacterial cleaner. We clean the splashback and tiles. We
            degrease the stovetop, wipe down the sink and taps, and clean the
            dishwasher filter and door seals. We clean the inside of the
            microwave and rangehood filters.
          </p>
          <p>
            We use different products for different surfaces to get the best
            result without causing damage. Acidic products on calcium deposits,
            alkaline degreasers on grease, mould killers on grout. Our cleaners
            know which product to use where and how to use them safely and
            effectively.
          </p>
          <p>
            Bathrooms and kitchens cleaned to this standard consistently pass
            property manager inspections. We take before-and-after photos so you
            have documentation of the work done. This protects you if there is
            any dispute during the final inspection.
          </p>
        </>
      }
      included={[
        "Full bathroom scrub (toilet, shower, bath, vanity, mirrors)",
        "Mould treatment in grout",
        "Descaling of taps and shower heads",
        "Kitchen cupboards (inside and out)",
        "Benchtops, splashback and sink",
        "Stovetop and rangehood",
        "Dishwasher filter and seals",
        "Exhaust fans",
      ]}
      priceItems={[
        { label: "Bathroom Only", price: "From $60" },
        { label: "Kitchen Only", price: "From $80" },
        { label: "Bathroom + Kitchen", price: "From $120" },
        { label: "Multiple Bathrooms", price: "Contact us" },
      ]}
    />
  );
}
