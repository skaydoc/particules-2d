export default class SelectableManager {
    elements = [];
    selected = null;
    /** @type{string} oldColor - saved color before selection */
    oldColor = null;

    add(element) {
        this.elements.push(element);
    }

    select(m) {
        // restaurer la couleur de l'ancien objet sélectionné
        if (this.selected) {
            this.selected.setColor(this.oldColor);
        }

        let minDistance = Infinity;
        let closest = null;
        // trouver l'élément le plus proche du point m
        for (const el of this.elements) {
            const dist = el.distance(m);
            if (dist < minDistance) {
                minDistance = dist;
                closest = el;
            }
        }
        // si la distance minimale est inférieure à un seuil, sélectionner l'élément et changer sa couleur
        if (minDistance < 30) {
            this.selected = closest;
            this.oldColor = this.selected.getColor();
            this.selected.setColor('green');
            console.log("Objet sélectionné ! Distance :", minDistance);
        } else {
            this.selected = null;
            this.oldColor = null;
            console.log("Clic dans le vide (distance minimale :", minDistance, ")");
        }
    }

    move(d) {
        if (this.selected) {
            this.selected.move(d);
        }
    }

    /**
     * Deselect the current object and restore its original color
     */
    deselect() {
        if (this.selected) {
            this.selected.setColor(this.oldColor);
            this.selected = null;
            this.oldColor = null;
        }
    }
}
