import TitleHeading from "@/components/TitleHeading";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useEffect, useState } from "react";

const LatestOrders = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const statuses = ["Pending", "Approved", "Rejected"];

  useEffect(() => {
    const api = async () => {
      setLoading(false);

      const fetchData = await fetch("https://api.escuelajs.co/api/v1/products");

      const res = await fetchData.json();

      const newData = res.map((item, index) => ({
        ...item,
        status: statuses[index % statuses.length],
      }));

      setData(newData);
      setLoading(true);
    };

    api();
  }, []);

  // Category list
  const categories = [
    "all",
    ...new Set(data.map((item) => item.category.slug)),
  ];

  // Filter data
  const filteredData = data.filter((item) => {
    const categoryMatch =
      categoryFilter === "all" || item.category.slug === categoryFilter;

    const statusMatch = statusFilter === "all" || item.status === statusFilter;

    return categoryMatch && statusMatch;
  });

  return (
    <div className="bg-white p-4 md:p-8 dark:bg-dark-1 shadow-col-2 rounded-[16px] flex flex-col gap-8">
      <TitleHeading title={"Latest Orders"} linkTitle={"More"} />
      <div className="flex gap-3 justify-end">
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-45 rounded-[4px]">
            <SelectValue placeholder="Category" className={"rounded-[4px]"} />
          </SelectTrigger>

          <SelectContent className={"rounded-[4px]"}>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category === "all" ? "All Categories" : category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40 rounded-[4px]">
            <SelectValue placeholder="Status" className={"rounded-[4px]"} />
          </SelectTrigger>

          <SelectContent className={"rounded-[4px]"}>
            <SelectItem value="all">All Status</SelectItem>

            <SelectItem value="Pending">Pending</SelectItem>

            <SelectItem value="Approved">Approved</SelectItem>

            <SelectItem value="Rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-col-3 border-none dark:bg-dark-2">
              <TableHead className="w-25">Name</TableHead>

              <TableHead className="text-center">Category</TableHead>

              <TableHead className="text-center">Price</TableHead>

              <TableHead className="text-center">Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading
              ? filteredData.slice(0, 20).map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium flex items-center gap-2">
                      <Avatar>
                        <AvatarImage
                          src={item.images?.[0]}
                          alt={item.title}
                          className="grayscale"
                        />

                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>

                      {item.title}
                    </TableCell>

                    <TableCell className="text-center">
                      {item.category.slug}
                    </TableCell>

                    <TableCell className="text-center">${item.price}</TableCell>

                    <TableCell className="text-center">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : item.status === "Pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              : Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>

                    <TableCell>
                      <Skeleton className="h-4 w-24 mx-auto" />
                    </TableCell>

                    <TableCell>
                      <Skeleton className="h-4 w-20 mx-auto" />
                    </TableCell>

                    <TableCell>
                      <Skeleton className="h-4 w-20 mx-auto" />
                    </TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default LatestOrders;
