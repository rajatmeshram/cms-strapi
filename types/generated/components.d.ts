import type { Schema, Struct } from '@strapi/strapi';

export interface AboutAboutMe extends Struct.ComponentSchema {
  collectionName: 'components_about_about_mes';
  info: {
    displayName: 'About Me';
  };
  attributes: {
    descriptiom: Schema.Attribute.Text;
    skills: Schema.Attribute.Component<'skills.skills', true>;
    title: Schema.Attribute.String;
    title2: Schema.Attribute.String;
  };
}

export interface CompanyTechCompanyTech extends Struct.ComponentSchema {
  collectionName: 'components_company_tech_company_teches';
  info: {
    displayName: 'company tech';
  };
  attributes: {
    tech: Schema.Attribute.String;
  };
}

export interface ContactContact extends Struct.ComponentSchema {
  collectionName: 'components_contact_contacts';
  info: {
    displayName: 'Contact';
  };
  attributes: {
    btn1_text: Schema.Attribute.String;
    btn1_url: Schema.Attribute.String;
    btn2_text: Schema.Attribute.String;
    btn2_url: Schema.Attribute.String;
    copywright: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ExperienceExperience extends Struct.ComponentSchema {
  collectionName: 'components_experience_experiences';
  info: {
    displayName: 'Experience';
  };
  attributes: {};
}

export interface LeftContentLeftContent extends Struct.ComponentSchema {
  collectionName: 'components_left_content_left_contents';
  info: {
    displayName: 'Left Content';
  };
  attributes: {
    descriptiom: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface PortfolioCardsPortfolioCards extends Struct.ComponentSchema {
  collectionName: 'components_portfolio_cards_portfolio_cards';
  info: {
    displayName: 'Portfolio Cards';
  };
  attributes: {
    btn_text: Schema.Attribute.String;
    btn_url: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface PortfolioPortfolio extends Struct.ComponentSchema {
  collectionName: 'components_portfolio_portfolios';
  info: {
    displayName: 'Portfolio';
  };
  attributes: {
    description: Schema.Attribute.Text;
    portfoliocards: Schema.Attribute.Component<
      'portfolio-cards.portfolio-cards',
      true
    >;
    technology_section: Schema.Attribute.Component<
      'technology-section.technology-section',
      false
    >;
    title: Schema.Attribute.String;
  };
}

export interface ProjectCardsProjectsCards extends Struct.ComponentSchema {
  collectionName: 'components_project_cards_projects_cards';
  info: {
    displayName: 'Projects_Cards';
  };
  attributes: {
    btn_text: Schema.Attribute.String;
    btn_url: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface QuoteSliderQuoteSlider extends Struct.ComponentSchema {
  collectionName: 'components_quote_slider_quote_sliders';
  info: {
    displayName: 'Quote Slider';
  };
  attributes: {
    author: Schema.Attribute.String;
    designation: Schema.Attribute.String;
    quotes: Schema.Attribute.String;
  };
}

export interface ResposibilityResposibility extends Struct.ComponentSchema {
  collectionName: 'components_resposibility_resposibilities';
  info: {
    displayName: 'resposibility';
  };
  attributes: {
    name: Schema.Attribute.String;
  };
}

export interface RightContentRightContent extends Struct.ComponentSchema {
  collectionName: 'components_right_content_right_contents';
  info: {
    displayName: 'Right Content';
  };
  attributes: {
    bt2_text: Schema.Attribute.String;
    btn1_text: Schema.Attribute.String;
    btn1_url: Schema.Attribute.String;
    btn2_url: Schema.Attribute.String;
    descriptiom: Schema.Attribute.Text;
    social_profiles: Schema.Attribute.Component<
      'social-profiles.social-profiles',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface SkillsSkills extends Struct.ComponentSchema {
  collectionName: 'components_skills_skills';
  info: {
    displayName: 'skills';
  };
  attributes: {
    skill_name: Schema.Attribute.String;
  };
}

export interface SocialProfilesSocialProfiles extends Struct.ComponentSchema {
  collectionName: 'components_social_profiles_social_profiles';
  info: {
    displayName: 'social profiles';
  };
  attributes: {
    social_icon: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface TechnologyListTechnologyList extends Struct.ComponentSchema {
  collectionName: 'components_technology_list_technology_lists';
  info: {
    displayName: 'Technology List';
  };
  attributes: {
    color: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface TechnologySectionTechnologySection
  extends Struct.ComponentSchema {
  collectionName: 'components_technology_section_technology_sections';
  info: {
    displayName: 'Technology Section';
  };
  attributes: {
    description: Schema.Attribute.Text;
    Technology_list: Schema.Attribute.Component<
      'technology-list.technology-list',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface WorkHistoryWorkData extends Struct.ComponentSchema {
  collectionName: 'components_work_history_work_data';
  info: {
    displayName: 'work data';
  };
  attributes: {
    work_history: Schema.Attribute.Component<'work-history.work-history', true>;
  };
}

export interface WorkHistoryWorkHistory extends Struct.ComponentSchema {
  collectionName: 'components_work_history_work_histories';
  info: {
    displayName: 'work-history';
  };
  attributes: {
    address: Schema.Attribute.String;
    comp_tech: Schema.Attribute.Component<'company-tech.company-tech', true>;
    Company: Schema.Attribute.String;
    date: Schema.Attribute.String;
    description: Schema.Attribute.String;
    designation: Schema.Attribute.String;
    resposibility: Schema.Attribute.Component<
      'resposibility.resposibility',
      true
    >;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.about-me': AboutAboutMe;
      'company-tech.company-tech': CompanyTechCompanyTech;
      'contact.contact': ContactContact;
      'experience.experience': ExperienceExperience;
      'left-content.left-content': LeftContentLeftContent;
      'portfolio-cards.portfolio-cards': PortfolioCardsPortfolioCards;
      'portfolio.portfolio': PortfolioPortfolio;
      'project-cards.projects-cards': ProjectCardsProjectsCards;
      'quote-slider.quote-slider': QuoteSliderQuoteSlider;
      'resposibility.resposibility': ResposibilityResposibility;
      'right-content.right-content': RightContentRightContent;
      'skills.skills': SkillsSkills;
      'social-profiles.social-profiles': SocialProfilesSocialProfiles;
      'technology-list.technology-list': TechnologyListTechnologyList;
      'technology-section.technology-section': TechnologySectionTechnologySection;
      'work-history.work-data': WorkHistoryWorkData;
      'work-history.work-history': WorkHistoryWorkHistory;
    }
  }
}
