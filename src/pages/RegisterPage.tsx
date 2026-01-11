import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, FormProvider, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

import {
  registrationSchema,
  type RegistrationFormData,
} from "@/schemas/registration.schema";
import {
  STEP_LABELS,
  STEP_FIELDS,
  type FieldName,
} from "@/types/business.types";
import {
  saveBusiness,
  getDraft,
  saveDraft,
} from "@/services/storage/businessStorage";
import {
  BusinessInfoStep,
  LocationStep,
  OwnerContactStep,
} from "@/components/registration";

const defaultValues: RegistrationFormData = {
  businessName: "",
  businessType: "" as RegistrationFormData["businessType"],
  registrationNumber: "",
  country: null,
  city: "",
  addressLine1: "",
  addressLine2: "",
  ownerName: "",
  email: "",
  phone: "",
  confirmPhone: "",
};

export function RegisterPage() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const methods = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema) as Resolver<RegistrationFormData>,
    mode: "onTouched",
    defaultValues,
  });

  const {
    trigger,
    getValues,
    reset,
    formState: { isSubmitting },
  } = methods;

  // Load draft on mount
  useEffect(() => {
    const draft = getDraft();
    if (draft) {
      reset({ ...defaultValues, ...draft });
    }
  }, [reset]);

  const handleNext = async () => {
    const fields = STEP_FIELDS[activeStep] as FieldName[];
    const isValid = await trigger(fields);

    if (isValid) {
      saveDraft(getValues());
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    const fields = STEP_FIELDS[activeStep] as FieldName[];
    const isValid = await trigger(fields);

    if (isValid) {
      const data = getValues();
      saveBusiness(data);
      setShowSuccess(true);
    }
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    navigate("/businesses");
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return <BusinessInfoStep />;
      case 1:
        return <LocationStep />;
      case 2:
        return <OwnerContactStep />;
      default:
        return null;
    }
  };

  const isLastStep = activeStep === STEP_LABELS.length - 1;

  return (
    <Box>
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        align="center"
        sx={{ fontSize: { xs: '1.5rem', sm: '2.125rem' } }}
      >
        Register Your Business
      </Typography>

      <Paper sx={{ p: { xs: 2, sm: 4 }, mt: { xs: 2, sm: 3 } }}>
        <Stepper
          activeStep={activeStep}
          sx={{ mb: { xs: 3, sm: 4 } }}
          alternativeLabel
        >
          {STEP_LABELS.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <FormProvider {...methods}>
          <form onSubmit={(e) => e.preventDefault()}>
            {renderStepContent(activeStep)}

            <Box
              sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}
            >
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                variant="outlined"
              >
                Back
              </Button>

              {isLastStep ? (
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              ) : (
                <Button variant="contained" onClick={handleNext}>
                  Next
                </Button>
              )}
            </Box>
          </form>
        </FormProvider>
      </Paper>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={handleCloseSuccess}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          Business registered successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}
