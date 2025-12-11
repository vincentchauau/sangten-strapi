import type { Schema, Struct } from '@strapi/strapi';

export interface SharedBusinessMetrics extends Struct.ComponentSchema {
  collectionName: 'components_shared_business_metrics';
  info: {
    displayName: 'Business Metrics';
  };
  attributes: {
    annualProfit: Schema.Attribute.BigInteger;
    annualRevenue: Schema.Attribute.BigInteger;
    businessLicense: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    employeeCount: Schema.Attribute.Integer;
    financialStatements: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    province: Schema.Attribute.String;
    suburb: Schema.Attribute.String;
    taxNumber: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedPopularityMetrics extends Struct.ComponentSchema {
  collectionName: 'components_shared_popularity_metrics';
  info: {
    displayName: 'Popularity Metrics';
  };
  attributes: {
    followerCount: Schema.Attribute.BigInteger;
    monthlyTraffic: Schema.Attribute.BigInteger;
    proofOfTraffic: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
  };
}

export interface SharedPricing extends Struct.ComponentSchema {
  collectionName: 'components_shared_pricings';
  info: {
    displayName: 'Price';
  };
  attributes: {
    currency: Schema.Attribute.Enumeration<['VND', 'USD']>;
    price: Schema.Attribute.BigInteger;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface SharedVerification extends Struct.ComponentSchema {
  collectionName: 'components_shared_verifications';
  info: {
    displayName: 'Verification';
    icon: 'check';
  };
  attributes: {
    isVerified: Schema.Attribute.Boolean;
    media: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    verificationNotes: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.business-metrics': SharedBusinessMetrics;
      'shared.media': SharedMedia;
      'shared.popularity-metrics': SharedPopularityMetrics;
      'shared.pricing': SharedPricing;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'shared.verification': SharedVerification;
    }
  }
}
