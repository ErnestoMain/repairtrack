import { useState } from 'react';
import type { FormEvent } from 'react';

import {
  UserRound,
  Smartphone,
  ClipboardList,
  Save,
  CheckCircle2,
  ArrowRight,
  Plus,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';

import { useRepairs } from '../hooks/useRepairs';

import type {
  CreateRepairOrderInput,
  RepairOrder,
} from '../types/repair';

import '../styles/components.css';
import '../styles/register-device.css';

const initialForm = {
  customerName: '',
  customerPhone: '',
  customerEmail: '',
  brand: '',
  model: '',
  imei: '',
  reportedIssue: '',
  physicalCondition: '',
};

type FormData = typeof initialForm;

type FormErrors = Partial<
  Record<keyof FormData, string>
>;

function RegisterDevicePage() {
  const { createOrder } = useRepairs();

  const [form, setForm] = useState<FormData>(
    initialForm
  );

  const [errors, setErrors] = useState<FormErrors>(
    {}
  );

  const [registeredOrder, setRegisteredOrder] =
    useState<RepairOrder | null>(null);

  function handleChange(
    field: keyof FormData,
    value: string
  ) {
    setForm((previousForm) => ({
      ...previousForm,
      [field]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));
  }

  function validateForm(): FormErrors {
    const newErrors: FormErrors = {};

    if (!form.customerName.trim()) {
      newErrors.customerName =
        'Ingresa el nombre del cliente.';
    }

    if (!/^\d{10}$/.test(form.customerPhone.trim())) {
      newErrors.customerPhone =
        'Ingresa un número de teléfono de 10 dígitos.';
    }

    if (
      form.customerEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.customerEmail.trim()
      )
    ) {
      newErrors.customerEmail =
        'Ingresa un correo electrónico válido.';
    }

    if (!form.brand.trim()) {
      newErrors.brand =
        'Ingresa la marca del dispositivo.';
    }

    if (!form.model.trim()) {
      newErrors.model =
        'Ingresa el modelo del dispositivo.';
    }

    if (
      form.imei.trim() &&
      !/^\d{15}$/.test(form.imei.trim())
    ) {
      newErrors.imei =
        'El IMEI debe contener 15 dígitos.';
    }

    if (!form.reportedIssue.trim()) {
      newErrors.reportedIssue =
        'Describe la falla reportada.';
    }

    if (!form.physicalCondition.trim()) {
      newErrors.physicalCondition =
        'Describe la condición física del equipo.';
    }

    return newErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const input: CreateRepairOrderInput = {
      ...form,
    };

    const newOrder = createOrder(input);

    setRegisteredOrder(newOrder);
    setForm(initialForm);
    setErrors({});
  }

  function handleNewRegistration() {
    setRegisteredOrder(null);
    setForm(initialForm);
    setErrors({});
  }

  if (registeredOrder) {
    return (
      <>
        <PageHeader
          title="Registro exitoso"
          description="El dispositivo fue recibido correctamente."
        />

        <section className="registration-success">
          <div className="success-icon">
            <CheckCircle2 size={40} />
          </div>

          <h2>¡Equipo registrado correctamente!</h2>

          <p>
            Se ha generado una nueva orden de reparación.
            Comparte el folio con el cliente para que
            pueda consultar el estado de su equipo.
          </p>

          <div className="registration-folio">
            <span>Folio de reparación</span>
            <strong>{registeredOrder.folio}</strong>
          </div>

          <div className="registration-summary">
            <div>
              <span>Cliente</span>
              <strong>
                {registeredOrder.customer.name}
              </strong>
            </div>

            <div>
              <span>Dispositivo</span>
              <strong>
                {registeredOrder.device.brand}{' '}
                {registeredOrder.device.model}
              </strong>
            </div>

            <div>
              <span>Estado inicial</span>

              <StatusBadge
                status={registeredOrder.status}
              />
            </div>

            <div>
              <span>Fecha de ingreso</span>

              <strong>
                {new Date(
                  registeredOrder.createdAt
                ).toLocaleDateString('es-MX')}
              </strong>
            </div>
          </div>

          <div className="success-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={handleNewRegistration}
            >
              <Plus size={18} />
              Registrar otro equipo
            </button>

            <Link
              to="/dashboard"
              className="primary-button"
            >
              Ir al Dashboard
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Registrar equipo"
        description="Registra un nuevo dispositivo para reparación."
      />

      <form
        className="register-device-form"
        onSubmit={handleSubmit}
        noValidate
      >
        {/* Información del cliente */}

        <section className="form-section">
          <div className="form-section-header">
            <div className="form-section-icon">
              <UserRound size={22} />
            </div>

            <div>
              <h2>Información del cliente</h2>
              <p>
                Datos de contacto del propietario
                del dispositivo.
              </p>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="customerName">
                Nombre completo <span>*</span>
              </label>

              <input
                id="customerName"
                type="text"
                placeholder="Ej. Juan Pérez"
                value={form.customerName}
                onChange={(event) =>
                  handleChange(
                    'customerName',
                    event.target.value
                  )
                }
                aria-invalid={!!errors.customerName}
                required
              />

              {errors.customerName && (
                <small className="field-error">
                  {errors.customerName}
                </small>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="customerPhone">
                Teléfono <span>*</span>
              </label>

              <input
                id="customerPhone"
                type="tel"
                inputMode="numeric"
                placeholder="Ej. 9930000000"
                maxLength={10}
                value={form.customerPhone}
                onChange={(event) =>
                  handleChange(
                    'customerPhone',
                    event.target.value
                  )
                }
                aria-invalid={!!errors.customerPhone}
                required
              />

              {errors.customerPhone && (
                <small className="field-error">
                  {errors.customerPhone}
                </small>
              )}
            </div>

            <div className="form-field full-width">
              <label htmlFor="customerEmail">
                Correo electrónico
                <small> (opcional)</small>
              </label>

              <input
                id="customerEmail"
                type="email"
                placeholder="cliente@correo.com"
                value={form.customerEmail}
                onChange={(event) =>
                  handleChange(
                    'customerEmail',
                    event.target.value
                  )
                }
                aria-invalid={!!errors.customerEmail}
              />

              {errors.customerEmail && (
                <small className="field-error">
                  {errors.customerEmail}
                </small>
              )}
            </div>
          </div>
        </section>

        {/* Información del dispositivo */}

        <section className="form-section">
          <div className="form-section-header">
            <div className="form-section-icon">
              <Smartphone size={22} />
            </div>

            <div>
              <h2>Información del dispositivo</h2>
              <p>
                Características e identificación
                del equipo recibido.
              </p>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="brand">
                Marca <span>*</span>
              </label>

              <input
                id="brand"
                type="text"
                list="device-brands"
                placeholder="Selecciona o escribe una marca"
                value={form.brand}
                onChange={(event) =>
                  handleChange(
                    'brand',
                    event.target.value
                  )
                }
                aria-invalid={!!errors.brand}
                required
              />

              <datalist id="device-brands">
                <option value="Apple" />
                <option value="Samsung" />
                <option value="Xiaomi" />
                <option value="Motorola" />
                <option value="Huawei" />
                <option value="Honor" />
                <option value="OPPO" />
                <option value="Realme" />
                <option value="Vivo" />
                <option value="Google" />
                <option value="Lanix" />
              </datalist>

              {errors.brand && (
                <small className="field-error">
                  {errors.brand}
                </small>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="model">
                Modelo <span>*</span>
              </label>

              <input
                id="model"
                type="text"
                placeholder="Ej. iPhone 13"
                value={form.model}
                onChange={(event) =>
                  handleChange(
                    'model',
                    event.target.value
                  )
                }
                aria-invalid={!!errors.model}
                required
              />

              {errors.model && (
                <small className="field-error">
                  {errors.model}
                </small>
              )}
            </div>

            <div className="form-field full-width">
              <label htmlFor="imei">
                IMEI <small>(opcional)</small>
              </label>

              <input
                id="imei"
                type="text"
                inputMode="numeric"
                maxLength={15}
                placeholder="Número de identificación de 15 dígitos"
                value={form.imei}
                onChange={(event) =>
                  handleChange(
                    'imei',
                    event.target.value
                  )
                }
                aria-invalid={!!errors.imei}
              />

              {errors.imei && (
                <small className="field-error">
                  {errors.imei}
                </small>
              )}
            </div>
          </div>
        </section>

        {/* Detalles de recepción */}

        <section className="form-section">
          <div className="form-section-header">
            <div className="form-section-icon">
              <ClipboardList size={22} />
            </div>

            <div>
              <h2>Detalles de recepción</h2>
              <p>
                Registra el problema y las condiciones
                en las que se recibe el equipo.
              </p>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="reportedIssue">
                Falla reportada <span>*</span>
              </label>

              <textarea
                id="reportedIssue"
                rows={4}
                placeholder="Describe el problema reportado por el cliente..."
                value={form.reportedIssue}
                onChange={(event) =>
                  handleChange(
                    'reportedIssue',
                    event.target.value
                  )
                }
                aria-invalid={!!errors.reportedIssue}
                required
              />

              {errors.reportedIssue && (
                <small className="field-error">
                  {errors.reportedIssue}
                </small>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="physicalCondition">
                Condición física <span>*</span>
              </label>

              <textarea
                id="physicalCondition"
                rows={4}
                placeholder="Describe golpes, rayones, daños visibles o desgaste..."
                value={form.physicalCondition}
                onChange={(event) =>
                  handleChange(
                    'physicalCondition',
                    event.target.value
                  )
                }
                aria-invalid={!!errors.physicalCondition}
                required
              />

              {errors.physicalCondition && (
                <small className="field-error">
                  {errors.physicalCondition}
                </small>
              )}
            </div>
          </div>
        </section>

        <div className="form-actions">
          <p>
            Los campos marcados con * son obligatorios.
          </p>

          <div className="form-action-buttons">
            <Link
              to="/dashboard"
              className="secondary-button"
            >
              Cancelar
            </Link>

            <button
              type="submit"
              className="primary-button"
            >
              <Save size={18} />
              Registrar equipo
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

export default RegisterDevicePage;