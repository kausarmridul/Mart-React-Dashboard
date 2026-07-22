import FormTitle from "@/components/FormTitle";
import Header from "@/components/Header";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CircleX } from "lucide-react";
import SelectGroupDiv from "@/components/SelectGroupDiv";

const CreateCampaign = () => {
  return (
    <>
      <Header title={"Create New Campaign"} type={false} />
      <div className="bg-white md:p-8 md:pt-10 p-4 dark:bg-dark-1 rounded-[12px]">
        <div className="mt-6">
          <FormTitle title1={"1"} title2={"Campaign info"} />
          <div className="grid lg:grid-cols-12 gap-8 mt-6">
            <div className="lg:col-span-3">
              <Field className={"gap-2"}>
                <FieldLabel
                  htmlFor="input-campaign-name"
                  className={
                    "font-normal text-sm leading-5.5 text-col-5 dark:text-white"
                  }
                >
                  Campaign name
                </FieldLabel>
                <Input
                  id="input-campaign-name"
                  type="text"
                  placeholder="ex. Birthday Offer"
                  className={"rounded-[4px]"}
                />
              </Field>
            </div>
            <div className="lg:col-span-6">
              <Field className={"gap-2"}>
                <FieldLabel
                  htmlFor="input-brands"
                  className={
                    "font-normal text-sm leading-5.5 text-col-5 dark:text-white"
                  }
                >
                  Brands/Outlets
                </FieldLabel>
                <Input
                  id="input-brands"
                  type="text"
                  placeholder="Hard Rock cafe, Koregaon park"
                  className={"rounded-[4px]"}
                />
              </Field>
            </div>
            <div className="lg:col-span-3">
              <Field className={"gap-2"}>
                <FieldLabel
                  htmlFor="input-channels"
                  className={
                    "font-normal text-sm leading-5.5 text-col-5 dark:text-white"
                  }
                >
                  Channels
                </FieldLabel>
                <Input
                  id="input-channels"
                  type="text"
                  placeholder="Email, SMS"
                  className={"rounded-[4px]"}
                />
              </Field>
            </div>
          </div>
        </div>
        <div className="mt-10">
          <FormTitle title1={"2"} title2={"Audience"} />
          <div className="grid lg:grid-cols-12 gap-8 mt-6">
            <div className="lg:col-span-3">
              <Field className={"gap-2"}>
                <FieldLabel
                  htmlFor="input-target-customers"
                  className={
                    "font-normal text-sm leading-5.5 text-col-5 dark:text-white"
                  }
                >
                  Target Customers
                </FieldLabel>
                <Input
                  id="input-target-customers"
                  type="text"
                  placeholder="5,000"
                  className={"rounded-[4px]"}
                />
              </Field>
            </div>
            <div className="lg:col-span-3">
              <Field className={"gap-2"}>
                <FieldLabel
                  htmlFor="input-emails"
                  className={
                    "font-normal text-sm leading-5.5 text-col-5 dark:text-white"
                  }
                >
                  Email Only
                </FieldLabel>
                <Input
                  id="input-emails"
                  type="text"
                  placeholder="2,750"
                  className={"rounded-[4px]"}
                />
              </Field>
            </div>
            <div className="lg:col-span-3">
              <Field className={"gap-2"}>
                <FieldLabel
                  htmlFor="input-sms"
                  className={
                    "font-normal text-sm leading-5.5 text-col-5 dark:text-white"
                  }
                >
                  Sms Only
                </FieldLabel>
                <Input
                  id="input-sms"
                  type="text"
                  placeholder="2,750"
                  className={"rounded-[4px]"}
                />
              </Field>
            </div>
            <div className="lg:col-span-3">
              <Field className={"gap-2"}>
                <FieldLabel
                  htmlFor="input-campaign-email"
                  className={
                    "font-normal text-sm leading-5.5 text-col-5 dark:text-white"
                  }
                >
                  Customers
                </FieldLabel>
                <SelectGroupDiv />
              </Field>
            </div>
          </div>
        </div>
        <div className="mt-12">
          <FormTitle title1={"3"} title2={"Time manage"} />
          <div className="grid lg:grid-cols-12 gap-8 mt-6">
            <div className="lg:col-span-3">
              <Field className={"gap-2"}>
                <FieldLabel
                  htmlFor="input-campaign-email"
                  className={
                    "font-normal text-sm leading-5.5 text-col-5 dark:text-white"
                  }
                >
                  Check
                </FieldLabel>
                <SelectGroupDiv />
              </Field>
            </div>
            <div className="lg:col-span-3">
              <Field className={"gap-2"}>
                <FieldLabel
                  htmlFor="input-campaign-email"
                  className={
                    "font-normal text-sm leading-5.5 text-col-5 dark:text-white"
                  }
                >
                  Time Range
                </FieldLabel>
                <SelectGroupDiv />
              </Field>
            </div>
            <div className="lg:col-span-5">
              <Field className={"gap-2"}>
                <FieldLabel
                  htmlFor="input-campaign-email"
                  className={
                    "font-normal text-sm leading-5.5 text-col-5 dark:text-white"
                  }
                >
                  Run length
                </FieldLabel>
                <SelectGroupDiv />
              </Field>
            </div>
          </div>
        </div>
        <div className="mt-12">
          <FormTitle title1={"4"} title2={"Create Rules"} />
          <div className="lg:w-5/10 border-l border-l-col-1 pl-3 lg:pl-4 mt-6.5 space-y-10">
            <div className="flex gap-5">
              <div className="font-semibold text-sm leading-5.5 text-col-1 lg:pt-1.5">
                If
              </div>
              <div className="flex gap-4 max-md:flex-wrap">
                <div className="flex flex-col  max-md:flex-wrap">
                  <div className="flex gap-3  max-md:flex-wrap">
                    <Field className={"gap-2"}>
                      <SelectGroupDiv />
                    </Field>
                    <Field className={"gap-2"}>
                      <SelectGroupDiv />
                    </Field>
                    <Field className={"gap-2"}>
                      <Input
                        id="input-campaign-name"
                        type="text"
                        placeholder="$100"
                        className={"rounded-[4px]"}
                      />
                    </Field>
                  </div>
                  <div className="mt-3 text-col-11 font-semibold leading-5.5 text-sm flex items-center gap-2">
                    <span>+</span>
                    <span>Add Condition</span>
                  </div>
                </div>
                <div className="pt-1.5">
                  <button className="flex items-center justify-center">
                    <CircleX className="text-col-10" />
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="font-semibold text-sm leading-5.5 text-col-1 lg:pt-1.5">
                And
              </div>
              <div className="flex gap-4 max-md:flex-wrap">
                <div className="flex flex-col  max-md:flex-wrap">
                  <div className="flex gap-3  max-md:flex-wrap">
                    <Field className={"gap-2"}>
                      <SelectGroupDiv />
                    </Field>
                    <Field className={"gap-2"}>
                      <SelectGroupDiv />
                    </Field>
                    <Field className={"gap-2"}>
                      <Input
                        id="input-campaign-name"
                        type="text"
                        placeholder="60"
                        className={"rounded-[4px]"}
                      />
                    </Field>
                  </div>
                  <div className="mt-3 text-col-11 font-semibold leading-5.5 text-sm flex items-center gap-2">
                    <span>+</span>
                    <span>Action</span>
                  </div>
                </div>
                <div className="pt-1.5">
                  <button className="flex items-center justify-center">
                    <CircleX className="text-col-10" />
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="font-semibold text-sm leading-5.5 text-col-1 lg:pt-1.5">
                Than
              </div>
              <div className="flex gap-4 max-md:flex-wrap">
                <div className="flex flex-col  max-md:flex-wrap">
                  <div className="flex gap-3  max-md:flex-wrap">
                    <Field className={"gap-2"}>
                      <SelectGroupDiv />
                    </Field>
                    <Field className={"gap-2"}>
                      <SelectGroupDiv />
                    </Field>
                    <Field className={"gap-2"}>
                      <Input
                        id="input-campaign-name"
                        type="text"
                        placeholder="$100"
                        className={"rounded-[4px]"}
                      />
                    </Field>
                  </div>
                  <div className="mt-3 text-col-11 font-semibold leading-5.5 text-sm flex items-center gap-2">
                    <span>+</span>
                    <span>Nested Condition</span>
                  </div>
                </div>
                <div className="pt-1.5">
                  <button className="flex items-center justify-center">
                    <CircleX className="text-col-10" />
                  </button>
                </div>
              </div>
            </div>
            <div className="font-semibold text-sm leading-5.5 text-col-4 dark:text-white flex items-center gap-1">
              <span>+</span>
              <span>New Rule</span>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-col-9 dark:border-dark-2 mt-10 flex justify-end gap-2">
          <Button
            className={
              "bg-transparent text-col-4 dark:text-white rounded-[4px] hover:bg-transparent px-4 h-11.5"
            }
          >
            Cancel
          </Button>
          <Button
            className={
              "bg-col-1 text-white rounded-[4px] hover:bg-col-1 px-4 h-11.5"
            }
          >
            Save Campaign
          </Button>
        </div>
      </div>
    </>
  );
};

export default CreateCampaign;
