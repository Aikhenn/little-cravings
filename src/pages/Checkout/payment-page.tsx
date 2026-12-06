import { Container } from "@/components/container";
import { OrderProgress } from "@/components/order-progress";
import { Panel } from "@/components/panel";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/bakes";
import { useOrder } from "@/order-context";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { paymentMethods } from "@/constants";
import ImageAttachment from "@/components/attachment/attachment";
function PaymentPage() {
  const { total } = useOrder();
  return (
    <Container>
      <OrderProgress current={4} />
      <h1>Payment</h1>

      <Panel>
        <div className="flex flex-col gap-6 md:flex-row md:gap-12">
          <div className="flex w-1/2 flex-col gap-3">
            <h1 className="text-xl font-bold">Amount to Pay</h1>
            <div className="flex flex-col items-center justify-center bg-background p-3 rounded-md">
              <p>Total</p>
              <p className="text-3xl font-bold">{formatPrice(total)}</p>
            </div>

            <Tabs className="w-full">
              <TabsList className="w-full">
                <TabsTrigger value="gcash">Gcash</TabsTrigger>
                <TabsTrigger value="paymaya">PayMaya</TabsTrigger>
                <TabsTrigger value="bank">Bank</TabsTrigger>
              </TabsList>

              {paymentMethods.map((method) => (
              <TabsContent value={method.value}>
                <div className="flex flex-col gap-3">
                  <p>{method.label}</p>
                  <img src="https://placehold.co/600x400" alt={method.label} />
                </div>
              </TabsContent>
              ))}
            </Tabs>
          </div>

          <Separator orientation="vertical" />

          <div className="flex w-1/2 flex-col gap-3">
            <h1 className="text-xl font-bold">Proof of Payment</h1>
            <div className="flex flex-col justify-between">
              <p>Reference Number</p>
              <Input type="text" placeholder="Reference Number" />
            </div>
            <div className="flex flex-col gap-2 h-full pb-6">
              <p>Attachment Image</p>
              <ImageAttachment />

            </div>
          </div>
        </div>
      </Panel>
    </Container>
  );
}

export default PaymentPage;
