import { LitElement, html, css } from 'lit';


class IsochronePanel extends LitElement {
static styles = css`
:host { width: 300px; padding: 10px; background: #f5f5f5; }
`;


constructor() {
super();
this.range = 15;
this.interval = 3;
this.profile = 'driving-car';
this.type = 'distance';
}


getSettings() {
return {
range: this.range * (this.type === 'distance' ? 1000 : 60),
interval: this.interval * (this.type === 'distance' ? 1000 : 60),
profile: this.profile,
type: this.type
};
}


render() {
return html`
<h3>Izochrony</h3>


<vaadin-combo-box
label="Profil"
.items=${['driving-car','cycling-regular','foot-walking']}
@value-changed=${e => this.profile = e.detail.value}
></vaadin-combo-box>


<vaadin-combo-box
label="Typ"
customElements.define('isochrone-panel', IsochronePanel);