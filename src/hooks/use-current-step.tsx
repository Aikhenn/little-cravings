import { orderProgressSteps } from "@/constants";
import { useLocation } from "react-router-dom";

function useCurrentStep() {
    const { pathname } = useLocation();
    const index = Math.max(orderProgressSteps.findIndex((step) => step.href === pathname), 0);

    return {
        step: orderProgressSteps[index],
        prev: orderProgressSteps[index - 1] || null,
        next: orderProgressSteps[index + 1] || null,
    };
}

export default useCurrentStep;