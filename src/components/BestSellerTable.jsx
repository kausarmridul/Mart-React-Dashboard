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
import { useEffect, useState } from "react";

const BestSellerTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="bg-white p-4 md:p-8 dark:bg-dark-1 shadow-col-2 rounded-[16px] flex flex-col gap-8">
      <TitleHeading title={"Bestsellers"} linkTitle={"More"} />
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className={"bg-col-3 border-none dark:bg-dark-2"}>
              <TableHead className="w-25">Name</TableHead>
              <TableHead className="text-center">Category</TableHead>
              <TableHead className="text-center">Price</TableHead>
              <TableHead className="text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              data.slice(5, 9).map((data) => {
                return (
                  <TableRow key={data.id}>
                    <TableCell className="font-medium flex items-center gap-2">
                      <Avatar>
                        <AvatarImage
                          src={data.images}
                          alt="@shadcn"
                          className="grayscale"
                        />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                      {data.title}
                    </TableCell>

                    <TableCell className="text-center">
                      {data.category.slug}
                    </TableCell>

                    <TableCell className="text-center">{data.price}</TableCell>

                    <TableCell className="text-center">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          data.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : status === "Pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {data.status}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <div>
                {Array.from({ length: 5 }).map((_, index) => (
                  <div className="flex gap-4" key={index}>
                    <Skeleton className="h-4 flex-1" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                ))}
              </div>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default BestSellerTable;
