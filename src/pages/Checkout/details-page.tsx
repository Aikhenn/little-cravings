import { useState } from "react";
import { Panel } from "@/components/panel";
import { Container } from "@/components/container";
import { OrderProgress } from "@/components/order-progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { useOrder } from "@/order-context";

function DetailsPage() {
  const navigate = useNavigate();
  const { order, setDetails } = useOrder();
  const { name, email, number } = order.details;

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [numberError, setNumberError] = useState("");

  function goToReview() {
    const nextName = name.trim();
    const nextEmail = email.trim();
    const digits = number.replace(/\D/g, "");
    const nextNameError = nextName ? "" : "Add your name so we know this order is yours.";
    const nextEmailError = nextEmail.includes("@")
      ? ""
      : "Add your email so we can reach you.";
    const nextNumberError =
      digits.length >= 10 ? "" : "Add your phone number so we can reach you.";

    setNameError(nextNameError);
    setEmailError(nextEmailError);
    setNumberError(nextNumberError);
    if (nextNameError || nextEmailError || nextNumberError) return;

    navigate("/orders/review");
  }

  return (
    <Container>
      <OrderProgress current={2} />
      <div className="flex flex-col gap-3">
        <h1 className="font-heading text-[32px] leading-[1.18] md:text-[44px]">
          Order Details
        </h1>
        <p className="text-sm leading-normal text-muted-foreground">
          Tell us how to reach you about this order.
        </p>
      </div>

      <Panel className="gap-6 md:gap-7">
        <div className="flex flex-col gap-6 md:flex-row md:gap-12">
          <div className="flex flex-1 flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <p className="text-sm font-medium">Full Name</p>
              <Input
                type="text"
                placeholder="Your full name"
                className="text-sm"
                value={name}
                onChange={(event) => setDetails({ name: event.target.value })}
              />
              {nameError ? <p className="text-sm text-destructive">{nameError}</p> : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <p className="text-sm font-medium">Email</p>
              <Input
                type="email"
                placeholder="Email"
                className="text-sm"
                value={email}
                onChange={(event) => setDetails({ email: event.target.value })}
              />
              {emailError ? <p className="text-sm text-destructive">{emailError}</p> : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <p className="text-sm font-medium">Phone Number</p>
              <div className="flex h-12 w-full items-center overflow-hidden rounded-lg border border-input focus-within:border-ring focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background">
                <span className="shrink-0 border-r border-input px-3 text-sm text-muted-foreground">
                  +63
                </span>
                <Input
                  type="tel"
                  placeholder="912 345 6789"
                  className="h-full border-0 text-sm shadow-none focus-visible:border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                  value={number}
                  onChange={(event) => setDetails({ number: event.target.value })}
                />
              </div>
              {numberError ? <p className="text-sm text-destructive">{numberError}</p> : null}
            </div>
          </div>

          <div className="hidden w-px self-stretch bg-border md:block" />

          <div className="flex flex-1 flex-col gap-2 rounded-xl bg-muted/50 p-4 md:bg-transparent md:p-0">
            <h2 className="text-[15px] font-semibold">Please note</h2>
            <p className="text-sm leading-normal text-muted-foreground">
              Nothing is charged on this page. We will call or text the number
              you leave here to confirm your order.
            </p>
            <p className="text-sm leading-normal text-muted-foreground">
              Double-check your name and phone so we can reach you.
            </p>
          </div>
        </div>

        <div className="h-px bg-border" />

        <div className="flex justify-between gap-3">
          <Button variant="ghost" onClick={() => navigate("/orders/date")}>
            Back
          </Button>
          <Button onClick={goToReview}>Review Order</Button>
        </div>
      </Panel>
    </Container>
  );
}

export default DetailsPage;
