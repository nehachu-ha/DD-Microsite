//strip html & hbs comments <!--x--> {{!-- x --}}
export const stripComments = (template: string): string => template.replace(/(\{\{|<)!--[\s\S]*?(?:--(>|}}))/g, "");
