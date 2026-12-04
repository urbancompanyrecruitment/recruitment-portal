import { Button, Card, Checkbox, Col, Form, Input, InputNumber, Radio, Row, Select, Typography } from 'antd';
import { useState } from 'react';
import {
  COOKING_FREQUENCY_OPTIONS,
  MAX_PARTNER_AGE,
  MIN_PARTNER_AGE,
  NATIONALITY_OPTIONS,
  PARTNER_COUNTRY_OPTIONS,
  PHONE_PATTERN,
  SINGAPORE_PHONE_PATTERN,
  TERMS,
  YES_NO_OPTIONS,
} from '@/domain/constant';
import { PartnerCountry } from '@/domain/interface';
import { isSingaporePhone } from '@/domain/phone';
import { Notice } from '@/shared/components/ui';
import {
  CHOOSE_ONE_ERROR,
  CONSENT_ERROR,
  COOKING_WRAPPER_COL,
  FILL_IN_ERROR,
  HEARD_ABOUT,
  HEARD_ABOUT_MAX_LENGTH,
  NAME_PART_MAX_LENGTH,
  PRIMARY_PHONE_ERROR,
  REGISTRATION_COPY,
  SINGAPORE_PHONE_COPY,
  SINGAPORE_PHONE_ERROR,
} from './constant';
import { PartnerDetailsFormProps, PartnerDetailsFormValues, RegistrationMode } from './interface';
import { SlotPicker } from './SlotPicker';

const FILL_IN = { required: true, whitespace: true, message: FILL_IN_ERROR };

const CHOOSE_ONE = { required: true, message: CHOOSE_ONE_ERROR };

export const PartnerDetailsForm = ({ mode, submitting, onSubmit }: PartnerDetailsFormProps) => {
  const [form] = Form.useForm<PartnerDetailsFormValues>();
  const [copyPrimary, setCopyPrimary] = useState(false);
  const country = Form.useWatch('country', form);
  const primaryPhone = Form.useWatch('primaryPhone', form) ?? '';
  const copy = REGISTRATION_COPY[mode];
  const isRecruiter = mode === RegistrationMode.Recruiter;
  const primaryIsSingapore = isSingaporePhone(primaryPhone);

  return (
    <Form
      form={form}
      layout="vertical"
      scrollToFirstError
      onValuesChange={changed => {
        if ('country' in changed) form.setFieldsValue({ interviewCity: undefined, slotId: undefined });

        if ('primaryPhone' in changed && copyPrimary) form.setFieldValue('singaporePhone', changed.primaryPhone);
      }}
      onFinish={values => onSubmit({ ...values, consent: true })}
    >
      <Row gutter={[23, 23]}>
        <Col xs={24} lg={13}>
          <Card title={copy.detailsTitle}>
            <Row gutter={18}>
              <Col xs={24} md={12}>
                <Form.Item name="firstName" label="First name" rules={[FILL_IN, { max: NAME_PART_MAX_LENGTH }]}>
                  <Input autoComplete="given-name" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item name="lastName" label="Last name" extra={copy.lastNameHint} rules={[FILL_IN, { max: NAME_PART_MAX_LENGTH }]}>
                  <Input autoComplete="family-name" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  name="primaryPhone"
                  label="Mobile number"
                  extra={copy.primaryPhoneHint}
                  rules={[FILL_IN, { pattern: PHONE_PATTERN, message: PRIMARY_PHONE_ERROR }]}
                >
                  <Input type="tel" placeholder="+95 9123 4567" autoComplete="tel" />
                </Form.Item>
              </Col>
              {isRecruiter && (
                <Col xs={24} md={12}>
                  <Form.Item
                    name="singaporePhone"
                    label={SINGAPORE_PHONE_COPY.label}
                    extra={SINGAPORE_PHONE_COPY.hint}
                    rules={[{ pattern: SINGAPORE_PHONE_PATTERN, message: SINGAPORE_PHONE_ERROR }]}
                  >
                    <Input type="tel" placeholder="+65 9123 4567" disabled={copyPrimary} />
                  </Form.Item>
                </Col>
              )}
              {isRecruiter && primaryIsSingapore && (
                <Col xs={24}>
                  <Form.Item>
                    <Checkbox
                      checked={copyPrimary}
                      onChange={event => {
                        setCopyPrimary(event.target.checked);
                        form.setFieldValue('singaporePhone', event.target.checked ? primaryPhone : '');
                      }}
                    >
                      {SINGAPORE_PHONE_COPY.copyPrimaryLabel}
                    </Checkbox>
                  </Form.Item>
                </Col>
              )}
              <Col xs={24} md={12}>
                <Form.Item name="country" label="Country you live in now" rules={[CHOOSE_ONE]}>
                  <Select placeholder="Select" options={PARTNER_COUNTRY_OPTIONS} />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item name="city" label="City you live in now" rules={[FILL_IN]}>
                  <Input />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item name="nationality" label="Nationality" rules={[CHOOSE_ONE]}>
                  <Select showSearch placeholder="Select" options={NATIONALITY_OPTIONS} optionFilterProp="label" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  name="age"
                  label="Age"
                  rules={[
                    { required: true, message: FILL_IN_ERROR },
                    {
                      type: 'number',
                      min: MIN_PARTNER_AGE,
                      max: MAX_PARTNER_AGE,
                      message: `Enter an age between ${MIN_PARTNER_AGE} and ${MAX_PARTNER_AGE}`,
                    },
                  ]}
                >
                  <InputNumber style={{ width: '100%' }} precision={0} />
                </Form.Item>
              </Col>
              {!isRecruiter && (
                <Col xs={24}>
                  <Form.Item name="referrer" label={HEARD_ABOUT.label} extra={HEARD_ABOUT.hint} rules={[FILL_IN, { max: HEARD_ABOUT_MAX_LENGTH }]}>
                    <Input />
                  </Form.Item>
                </Col>
              )}
              <Col xs={24} md={12}>
                <Form.Item name="comfortableWithDogs" label={copy.dogsLabel} rules={[CHOOSE_ONE]}>
                  <Radio.Group optionType="button" options={YES_NO_OPTIONS} />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item name="deepCleaningExperience" label={copy.deepCleaningLabel} rules={[CHOOSE_ONE]}>
                  <Radio.Group optionType="button" options={YES_NO_OPTIONS} />
                </Form.Item>
              </Col>
              <Col xs={24}>
                <Form.Item name="cookingFrequency" label={copy.cookingLabel} wrapperCol={COOKING_WRAPPER_COL} rules={[CHOOSE_ONE]}>
                  <Select placeholder="Select" options={COOKING_FREQUENCY_OPTIONS} />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              name="consent"
              valuePropName="checked"
              rules={[{ validator: (_, checked) => (checked ? Promise.resolve() : Promise.reject(new Error(CONSENT_ERROR))) }]}
            >
              <Checkbox>{copy.consent}</Checkbox>
            </Form.Item>
            <Typography.Paragraph type="secondary" className="small">
              {copy.termsNote}{' '}
              <a href={TERMS.partnerPdf} target="_blank" rel="noreferrer">
                {TERMS.label}
              </a>
              .
            </Typography.Paragraph>
            <Button type="primary" htmlType="submit" size="large" loading={submitting}>
              {copy.submit}
            </Button>
          </Card>
        </Col>
        <Col xs={24} lg={11}>
          <Card title={copy.interviewTitle}>
            <SlotPicker country={country} />
            {country !== PartnerCountry.Others && <Notice style={{ marginTop: 22, marginBottom: 0 }}>{copy.slotNotice}</Notice>}
          </Card>
        </Col>
      </Row>
    </Form>
  );
};
