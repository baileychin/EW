let animals = [
            ["African Wild Dog", "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQppNT6nHbUUUZ4Ig4olJsopUr0x_s0B4ue5bmKr6o_84N4mZHt", "pages/Africa/African-Wild-Dog.html"],
            ["Black Rhino", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7Ly2SN9WreDIU7v7I9gsdrFMOfW9dVx2yMvosG_0_9w&s=10", "pages/Africa/Black-Rhino.html"],
            ["Red Wolf", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2OCHRswsRpQUE2oF9iADHjhTSlqVEe9Vy-YgfEtJMFcDUEdNGTqkrvro&s=10", "pages/North-America/Red-Wolf.html"],
            ["Black-Footed Ferret", "https://centerofthewest.org/cdn-cgi/image/width=1024,height=734,fit=crop,quality=60,scq=45,gravity=auto,sharpen=1,metadata=none,format=auto,onerror=redirect/wp-content/uploads/2017/09/Blackfooted-ferrets_NBFFCC.jpg", "pages/North-America/Black-Footed-Ferret.html"],
            ["Numbat", "https://images.squarespace-cdn.com/content/v1/5308542ce4b0dd985a42b5ef/f0beae63-9b8e-4aec-a182-9f19e7daaee9/746452276_1431703038990897_2719597862558392191_n.jpg", "pages/Australia/Numbat.html"],
            ["Southern Cassowary", "https://animals.sandiegozoo.org/sites/default/files/2017-12/cassowary-01.jpg", "pages/Australia/Southern-Cassowary.html"],
            ["Emperor Penguin", "https://assets.bwbx.io/images/users/iqjWHBFdfxIU/iKIWgaiJUtss/v2/1200x900.jpg", "pages/Antartica/Emperor-Penguin.html"],
            ["Blue Whale", "https://www.whalewatching.com/wp-content/uploads/2017/03/blue-whale.jpg", "pages/Antartica/Blue-Whale.html"],
            ["Red Panda", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCqYcPPXKAmx1AUafJcJFQ3vJ9RQmG_9xH0vqAXEocBg&s=10", "pages/Asia/Red-Panda.html"],
            ["Snow Leopard", "https://cdn.britannica.com/52/170952-050-A545E35D/carnivore-Snow-leopard-regions-subcontinent-Asia-Indian.jpg", "pages/Asia/Snow-Leopard.html"],
            ["European Eel", "https://www.wwt.org.uk/uploads/images/2024-08-05/eel-2-717x403px.jpg", "pages/Europe/European-Eel.html"],
            ["European Mink", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6Fe737voY_AgnHPg-aSzqC2bW9WUrCcAFZlAL4Mboi48q4FaaaunxubM&s=10", "pages/Europe/European-Mink.html"],
            ["Galapagos Giant Tortoise", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtr3o1EcCre0jZDv6fOjvobgMcn9ljpiEQzuZBlz8xbvMLQA3WiFSZogZbE-AyhJmZMl3sdNvl9nWXAVkEAWhMDkve6pWsaxgKwV3fuA&s=10", "pages/South-America/Galapagos-Giant-Tortoise.html"],
            ["Glaucous Macaw", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOVd_Y4ZMBUfUNmRCFg5E6SzZlKQPEjRtcjFGdHld2Qm367Td5vEFcD2iv8SiXBB_rXlEshc6NomJw8TFPeXdp7TlehMo8IskIJ1mjoFI&s=10", "pages/South-America/Glaucous-Macaw.html"]
        ];

        let places = ["1st Place", "2nd Place", "3rd Place"];
        for(let p=4;p<animals.length+1;p++){
            places.push(p+"th Place")
        }

       
        function pickThree() {
            let copy = animals.slice();
            let picked = [];
            for (let i = 0; i < places.length; i++) {
                let random = Math.floor(Math.random() * copy.length);
                picked.push(copy[random]);
                copy.splice(random, 1);
            }
            return picked;
        }

       
        let favoritesList = pickThree();
        let donationsList = pickThree();

    
        function showTab(tab) {
            let winners;

            if (tab === "favorites") {
                winners = favoritesList;
                document.getElementById("subtitle").innerHTML = "Animals with the most favorites";
            } else {
                winners = donationsList;
                document.getElementById("subtitle").innerHTML = "Animals with the most donations";
            }

            
            document.getElementById("tab-favorites").setAttribute("aria-selected", tab === "favorites");
            document.getElementById("tab-donations").setAttribute("aria-selected", tab === "donations");

     
            document.getElementById("list").innerHTML = winners.map((animal, index) => `
                <a class="animal-card" href="${animal[2]}">
                    <img class="animal-card__image" src="${animal[1]}" alt="${animal[0]}">
                    <div class="animal-card__body">
                        <div>
                            <p class="lb-entry__place">${places[index]}</p>
                            <h2>${animal[0]}</h2>
                        </div>
                        <span class="animal-card__arrow" aria-hidden="true">&rarr;</span>
                    </div>
                </a>
            `).join("");
        }

      
        showTab("favorites");