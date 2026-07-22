import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
const demo = [
  { label: "All", value: "all" },
  { label: "Demo 1", value: "demo1" },
  { label: "demo 2", value: "demo2" },
];
const SelectGroupDiv = () => {
  return (
    <>
      <Select items={demo} defaultValue="all">
        <SelectTrigger id="form-country" className={"rounded-[4px]"}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {demo.map((demo) => (
              <SelectItem key={demo.value} value={demo.value}>
                {demo.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </>
  );
};

export default SelectGroupDiv;
