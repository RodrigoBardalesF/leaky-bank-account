import BasePage from '#framework/ui/page/BasePage.js';
import { Label, Button } from '#framework/ui/elements/index.js';

export default class MainPage extends BasePage {
  constructor(page) {
    super(new Label(page.getByRole('heading', { name:'Click Events', exact:true }), 'Main Page Header'), 'Main Page');
    
    this.Button = (animal) => new Button(page.getByRole('button',{name:`${animal}`}),'Button with the name Dog');
    this.dogText = new Label(page.getByRole('heading',{name:'Woof!'}),'Visible text after clicking button');
    
  }

  async clickButton(animal) {
    await this.Button(animal).click();
  }

  async verifyText(){
    return await this.dogText.getText();
  }

}