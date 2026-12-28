// Legal details of the company behind Tacoza. Public: keep tax numbers,
// bank details and directors' names out of this file.
export const company = {
  legalName: "Ventrio Technologies Private Limited",
  cin: "U62099PN2026PTC263184",
  address: [
    "Off 9 Business Square, Baner Pashan Link Road",
    "Armament, Pune City, Pune 411021",
    "Maharashtra, India",
  ],
};

export function CompanyDefinition() {
  return (
    <p className="text-slate-500 font-[350] mb-4">
      In this document, “Tacoza”, “we” and “us” mean {company.legalName}.
    </p>
  );
}
