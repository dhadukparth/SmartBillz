import { Formik, FormikProps } from 'formik';
import React from 'react';
import * as Yup from 'yup';

interface FormWrapperProps<T> {
  initialValues: T;
  validationSchema?: Yup.ObjectSchema<any>;
  onSubmit: (values: T) => void | Promise<void>;
  children: (formikProps: FormikProps<T>) => React.ReactNode;
}

function FormWrapper<T extends Record<string, any>>({
  initialValues,
  validationSchema,
  onSubmit,
  children,
}: FormWrapperProps<T>) {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {(formikProps) => children(formikProps)}
    </Formik>
  );
}

export default FormWrapper;