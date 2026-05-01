import type { Schema, Struct } from '@strapi/strapi';

export interface ButtonsText extends Struct.ComponentSchema {
  collectionName: 'components_buttons_texts';
  info: {
    displayName: 'text';
  };
  attributes: {
    link: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface ComponentsAboutHero extends Struct.ComponentSchema {
  collectionName: 'components_components_about_heroes';
  info: {
    displayName: 'aboutHero';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<
      ['default', 'dark', 'light', 'minimal']
    >;
  };
}

export interface ComponentsAboutStory extends Struct.ComponentSchema {
  collectionName: 'components_components_about_stories';
  info: {
    displayName: 'aboutStory';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    paragraph: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultMarkdown';
        }
      >;
    Stats: Schema.Attribute.Component<'components.stats', true>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsBulletPoints extends Struct.ComponentSchema {
  collectionName: 'components_components_bullet_points';
  info: {
    displayName: 'bulletPoints';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface ComponentsColumn extends Struct.ComponentSchema {
  collectionName: 'components_components_columns';
  info: {
    displayName: 'column';
  };
  attributes: {
    links: Schema.Attribute.Component<'buttons.text', true>;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsCreateAccount extends Struct.ComponentSchema {
  collectionName: 'components_components_create_accounts';
  info: {
    displayName: 'createAccount';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    buttons: Schema.Attribute.Component<'buttons.text', true>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsDropdownItems extends Struct.ComponentSchema {
  collectionName: 'components_components_dropdown_items';
  info: {
    displayName: 'dropdownItems';
  };
  attributes: {
    label: Schema.Attribute.String;
    slug: Schema.Attribute.String;
  };
}

export interface ComponentsExtraFeatures extends Struct.ComponentSchema {
  collectionName: 'components_components_extra_features';
  info: {
    displayName: 'extraFeatures';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Component<'components.icons', false>;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsFeatures extends Struct.ComponentSchema {
  collectionName: 'components_components_features';
  info: {
    displayName: 'Features';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Component<'components.icons', false>;
    label: Schema.Attribute.String;
    topRightext: Schema.Attribute.String;
  };
}

export interface ComponentsFields extends Struct.ComponentSchema {
  collectionName: 'components_components_fields';
  info: {
    displayName: 'fields';
  };
  attributes: {
    placeholder: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface ComponentsForm extends Struct.ComponentSchema {
  collectionName: 'components_components_forms';
  info: {
    displayName: 'form';
  };
  attributes: {
    button: Schema.Attribute.Component<'buttons.text', true>;
    fileds: Schema.Attribute.Component<'components.fields', true>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsHeroHome extends Struct.ComponentSchema {
  collectionName: 'components_components_hero_homes';
  info: {
    displayName: 'heroHome';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    buttons: Schema.Attribute.Component<'buttons.text', true>;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    subTitle: Schema.Attribute.Text;
    tiltle: Schema.Attribute.String;
  };
}

export interface ComponentsIcons extends Struct.ComponentSchema {
  collectionName: 'components_components_icons';
  info: {
    displayName: 'icons';
  };
  attributes: {
    icons: Schema.Attribute.Enumeration<
      [
        'BarChart3',
        'ShieldCheck',
        'TrendingUp',
        'User',
        'Settings',
        'ShoppingCart',
        'Package',
        'Globe',
      ]
    >;
  };
}

export interface ComponentsMembers extends Struct.ComponentSchema {
  collectionName: 'components_components_members';
  info: {
    displayName: 'members';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
    role: Schema.Attribute.String;
  };
}

export interface ComponentsMessage extends Struct.ComponentSchema {
  collectionName: 'components_components_messages';
  info: {
    displayName: 'message';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    message: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultMarkdown';
        }
      >;
    name: Schema.Attribute.String;
    role: Schema.Attribute.String;
    subText: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsMetrics extends Struct.ComponentSchema {
  collectionName: 'components_components_metrics';
  info: {
    displayName: 'Metrics';
  };
  attributes: {
    subText: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsOnboard extends Struct.ComponentSchema {
  collectionName: 'components_components_onboards';
  info: {
    displayName: 'onboard';
  };
  attributes: {
    button: Schema.Attribute.Component<'buttons.text', false>;
    icons: Schema.Attribute.Component<'components.icons', false>;
    points: Schema.Attribute.Component<'components.bullet-points', true>;
    subText: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsPartners extends Struct.ComponentSchema {
  collectionName: 'components_components_partners';
  info: {
    displayName: 'partners';
  };
  attributes: {
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsPicSection extends Struct.ComponentSchema {
  collectionName: 'components_components_pic_sections';
  info: {
    displayName: 'PicSection';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    bulletPoints: Schema.Attribute.Component<'components.bullet-points', true>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsSocialmedia extends Struct.ComponentSchema {
  collectionName: 'components_components_socialmedias';
  info: {
    displayName: 'socialmedia';
    icon: 'bold';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['Twitter', 'LinkedIn', 'Facebook', 'Instagram']
    >;
    url: Schema.Attribute.String;
  };
}

export interface ComponentsStats extends Struct.ComponentSchema {
  collectionName: 'components_components_stats';
  info: {
    displayName: 'stats';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.Integer;
  };
}

export interface ComponentsTeam extends Struct.ComponentSchema {
  collectionName: 'components_components_teams';
  info: {
    displayName: 'team';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    members: Schema.Attribute.Component<'components.members', true>;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsVerticleCards extends Struct.ComponentSchema {
  collectionName: 'components_components_verticle_cards';
  info: {
    displayName: 'verticleCards';
  };
  attributes: {
    subText: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface QAQuestionAnswer extends Struct.ComponentSchema {
  collectionName: 'components_q_a_question_answers';
  info: {
    displayName: 'questionAnswer';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    question: Schema.Attribute.Text;
  };
}

export interface SectionAboutFeatures extends Struct.ComponentSchema {
  collectionName: 'components_section_about_features';
  info: {
    displayName: 'aboutFeatures';
  };
  attributes: {
    aboutFeatures: Schema.Attribute.Component<'components.features', true>;
    badgeText: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionAboutHero extends Struct.ComponentSchema {
  collectionName: 'components_section_about_heroes';
  info: {
    displayName: 'aboutHero';
  };
  attributes: {
    aboutHero: Schema.Attribute.Component<'components.about-hero', false>;
  };
}

export interface SectionAboutStory extends Struct.ComponentSchema {
  collectionName: 'components_section_about_stories';
  info: {
    displayName: 'aboutStory';
  };
  attributes: {
    aboutStory: Schema.Attribute.Component<'components.about-story', false>;
  };
}

export interface SectionCreateAccount extends Struct.ComponentSchema {
  collectionName: 'components_section_create_accounts';
  info: {
    displayName: 'createAccount';
  };
  attributes: {
    createAccount: Schema.Attribute.Component<
      'components.create-account',
      false
    >;
  };
}

export interface SectionExtraFeatures extends Struct.ComponentSchema {
  collectionName: 'components_section_extra_features';
  info: {
    displayName: 'extraFeatures';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    extraFeatures: Schema.Attribute.Component<
      'components.extra-features',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface SectionFeatures extends Struct.ComponentSchema {
  collectionName: 'components_section_features';
  info: {
    displayName: 'Features';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    Features: Schema.Attribute.Component<'components.features', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionForm extends Struct.ComponentSchema {
  collectionName: 'components_section_forms';
  info: {
    displayName: 'form';
  };
  attributes: {
    form: Schema.Attribute.Component<'components.form', false>;
  };
}

export interface SectionHeroHome extends Struct.ComponentSchema {
  collectionName: 'components_section_hero_homes';
  info: {
    displayName: 'heroHome';
  };
  attributes: {
    heroHome: Schema.Attribute.Component<'components.hero-home', false>;
  };
}

export interface SectionHeroStyle2 extends Struct.ComponentSchema {
  collectionName: 'components_section_hero_style2s';
  info: {
    displayName: 'heroStyle2';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    subTitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<
      ['default', 'dark', 'light', 'minimal']
    >;
  };
}

export interface SectionHeroStyle3 extends Struct.ComponentSchema {
  collectionName: 'components_section_hero_style3s';
  info: {
    displayName: 'heroStyle3';
  };
  attributes: {
    heroStyle3: Schema.Attribute.Component<'components.about-hero', false>;
  };
}

export interface SectionLeftPic extends Struct.ComponentSchema {
  collectionName: 'components_section_left_pics';
  info: {
    displayName: 'LeftPic';
  };
  attributes: {
    LeftPic: Schema.Attribute.Component<'components.pic-section', false>;
  };
}

export interface SectionMatricsStyle2 extends Struct.ComponentSchema {
  collectionName: 'components_section_matrics_style2s';
  info: {
    displayName: 'matricsStyle2';
  };
  attributes: {
    metricsStyle2: Schema.Attribute.Component<'components.metrics', true>;
  };
}

export interface SectionMessage extends Struct.ComponentSchema {
  collectionName: 'components_section_messages';
  info: {
    displayName: 'message';
  };
  attributes: {
    message: Schema.Attribute.Component<'components.message', false>;
  };
}

export interface SectionMetrics extends Struct.ComponentSchema {
  collectionName: 'components_section_metrics';
  info: {
    displayName: 'Metrics';
  };
  attributes: {
    metrics: Schema.Attribute.Component<'components.metrics', true>;
  };
}

export interface SectionOnboard extends Struct.ComponentSchema {
  collectionName: 'components_section_onboards';
  info: {
    displayName: 'onboard';
  };
  attributes: {
    onboard: Schema.Attribute.Component<'components.onboard', true>;
  };
}

export interface SectionOverview extends Struct.ComponentSchema {
  collectionName: 'components_section_overviews';
  info: {
    displayName: 'overview';
  };
  attributes: {
    paragraph: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultMarkdown';
        }
      >;
    title: Schema.Attribute.String;
  };
}

export interface SectionPartners extends Struct.ComponentSchema {
  collectionName: 'components_section_partners';
  info: {
    displayName: 'partners';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    partners: Schema.Attribute.Component<'components.partners', true>;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionPoints extends Struct.ComponentSchema {
  collectionName: 'components_section_points';
  info: {
    displayName: 'points';
  };
  attributes: {
    points: Schema.Attribute.Component<'components.bullet-points', true>;
    subText: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultMarkdown';
        }
      >;
    title: Schema.Attribute.String;
  };
}

export interface SectionQuestionsAnswer extends Struct.ComponentSchema {
  collectionName: 'components_section_questions_answers';
  info: {
    displayName: 'QuestionsAnswer';
  };
  attributes: {
    badge: Schema.Attribute.String;
    faqs: Schema.Attribute.Component<'q-a.question-answer', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionRightPic extends Struct.ComponentSchema {
  collectionName: 'components_section_right_pics';
  info: {
    displayName: 'RightPic';
  };
  attributes: {
    RightPic: Schema.Attribute.Component<'components.pic-section', false>;
  };
}

export interface SectionStats extends Struct.ComponentSchema {
  collectionName: 'components_section_stats';
  info: {
    displayName: 'stats';
  };
  attributes: {
    Stats: Schema.Attribute.Component<'components.stats', true>;
  };
}

export interface SectionTeam extends Struct.ComponentSchema {
  collectionName: 'components_section_teams';
  info: {
    displayName: 'team';
  };
  attributes: {
    team: Schema.Attribute.Component<'components.team', false>;
  };
}

export interface SectionVerticleCards extends Struct.ComponentSchema {
  collectionName: 'components_section_verticle_cards';
  info: {
    displayName: 'verticleCards';
  };
  attributes: {
    cards: Schema.Attribute.Component<'components.verticle-cards', true>;
    subTitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'buttons.text': ButtonsText;
      'components.about-hero': ComponentsAboutHero;
      'components.about-story': ComponentsAboutStory;
      'components.bullet-points': ComponentsBulletPoints;
      'components.column': ComponentsColumn;
      'components.create-account': ComponentsCreateAccount;
      'components.dropdown-items': ComponentsDropdownItems;
      'components.extra-features': ComponentsExtraFeatures;
      'components.features': ComponentsFeatures;
      'components.fields': ComponentsFields;
      'components.form': ComponentsForm;
      'components.hero-home': ComponentsHeroHome;
      'components.icons': ComponentsIcons;
      'components.members': ComponentsMembers;
      'components.message': ComponentsMessage;
      'components.metrics': ComponentsMetrics;
      'components.onboard': ComponentsOnboard;
      'components.partners': ComponentsPartners;
      'components.pic-section': ComponentsPicSection;
      'components.socialmedia': ComponentsSocialmedia;
      'components.stats': ComponentsStats;
      'components.team': ComponentsTeam;
      'components.verticle-cards': ComponentsVerticleCards;
      'q-a.question-answer': QAQuestionAnswer;
      'section.about-features': SectionAboutFeatures;
      'section.about-hero': SectionAboutHero;
      'section.about-story': SectionAboutStory;
      'section.create-account': SectionCreateAccount;
      'section.extra-features': SectionExtraFeatures;
      'section.features': SectionFeatures;
      'section.form': SectionForm;
      'section.hero-home': SectionHeroHome;
      'section.hero-style2': SectionHeroStyle2;
      'section.hero-style3': SectionHeroStyle3;
      'section.left-pic': SectionLeftPic;
      'section.matrics-style2': SectionMatricsStyle2;
      'section.message': SectionMessage;
      'section.metrics': SectionMetrics;
      'section.onboard': SectionOnboard;
      'section.overview': SectionOverview;
      'section.partners': SectionPartners;
      'section.points': SectionPoints;
      'section.questions-answer': SectionQuestionsAnswer;
      'section.right-pic': SectionRightPic;
      'section.stats': SectionStats;
      'section.team': SectionTeam;
      'section.verticle-cards': SectionVerticleCards;
    }
  }
}
