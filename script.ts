class RatingComponent {
  // class varaibles
  static TEMPLETE_ID = "rating-component";
  static get_template() {
    const template_element = document.getElementById(this.TEMPLETE_ID) as HTMLTemplateElement;
    const template_content = template_element.content
    return template_content
  }
  static template = this.get_template();

  //instance variables
  rating
  html

  constructor(rating = 0) {
    // setup data
    this.rating = rating
    this.html = null
  }

  init_HTML(parent: Element) {
    // create html element
    const template_instance = document.importNode(RatingComponent.template, true);
    this.html = template_instance.firstElementChild as Element;
    // set up property shortcuts
    // set up DOM object
    // add to DOM
    parent.appendChild(template_instance);
  }

  render() {
  }

}

// define data

// initialze html template objects
let root = document.querySelector("body") as Element;

const rating_component = new RatingComponent()
rating_component.init_HTML(root)
