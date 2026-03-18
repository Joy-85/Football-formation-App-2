const select = document.querySelector('select');

const userFormation = {};

// console.log(userFormation);
const attribute = document.querySelector('.grid-item');
let editedPlayersArray = []




select.addEventListener('change', () => {
    const choice = select.value;
    createFormationPosition(userFormation, choice);
    // console.log('Updated Formation:' , userFormation);
})

function createFormationPosition(obj, num){
    if (!num) {
        // console.log('No formation selected');
        return obj;
    }
    
    Object.keys(obj).forEach(key => delete obj[key]);
    
    let arrayNum = num.split('');
    // console.log('Formation array:', arrayNum);
    
    // const goalKeeperCount = parseInt(arrayNum[0]); 
    const defenseCount = parseInt(arrayNum[0]) || 4 ;
    const midDefenseCount = parseInt(arrayNum[1]);
    const midFieldCount = parseInt(arrayNum[2]);
    const midAttackCount = parseInt(arrayNum[3]);
    const attackCount = parseInt(arrayNum[4]);
    const gridItems = document.querySelectorAll('.grid-item');
    const keeper = document.querySelector('.keeper');
    
    function clearGridItems() {
        gridItems.forEach(item => {
            item.innerHTML = '';
        });
        keeper.innerHTML = '';
    }

    clearGridItems();
    const allPositions = []

    obj.goalKeeper = ['GK'];
    allPositions.push(...obj.goalKeeper);

    obj.defense = [];

    // const attributesArray = [];
    if (defenseCount === 4)
    {
        obj.defense.push('LB', 'CB', 'CB', 'RB')
        // const defense = obj.defense;
    }
    else
    {
        // obj.defense = [];
        obj.defense.push('CB', "CB", 'CB');
        
    }
        allPositions.push(...obj.defense);
    
    
    
    
    obj.midDefense = [];
    if(midDefenseCount === 2 && defenseCount === 3)
    {
        obj.midDefense.push('LWB', 'RWB');
        

    }
    else if(midDefenseCount === 2 && defenseCount !== 3)
    {
        obj.midDefense.push('DM', 'DM')
        
    }
    else if(midDefenseCount === 0)
    {
        obj.midDefense = [];
    }
    else
    {
        obj.midDefense.push('DM')
        
    }

    allPositions.push(...obj.midDefense);

    

    obj.midField = [];
    if(midFieldCount === 0)
    {
        obj.midField = [];
    }
    else if(midFieldCount === 2)
    {
        obj.midField.push('CM', 'CM');
    }
    else if(midFieldCount === 3)
    {
        obj.midField.push('CM', 'CM', 'CM');
    }
    else
    {
        obj.midField.push('LM', 'CM', 'CM', 'RM');
    }
    allPositions.push(...obj.midField);
    


    obj.midAttack = [];
    if(midAttackCount === 0)
    {
        obj.midAttack = [];
    }
    else if (midAttackCount === 1)
    {
        obj.midAttack.push('AM');
    }
    else if (midAttackCount === 2)
    {
        obj.midAttack.push('LW', 'RW');
    }
    else
    {
        obj.midAttack.push('LW', 'AM', 'RW');
    }

    allPositions.push(...obj.midAttack);
    


    obj.attack = [];
    if(attackCount === 1)
    {
        obj.attack.push('CF');
    }
    else
    {
        obj.attack.push('CF', 'CF');
    }

    allPositions.push(...obj.attack);
    displayElements(keeper, gridItems, allPositions);


    return obj;

    
}

function displayElements(single,elements, positions) {
        single.innerHTML = '';
        let singleCount = 0;
        const singleAttribute = single.getAttribute('data-position');
        if(positions[singleCount] === singleAttribute)
        {
            let counter = singleCount + 1;
            let convertedCounter = String(counter);
            // console.log("The goal keeper's number is ", convertedCounter);
            createElement(positions[singleCount], single,convertedCounter);
        }
        for(const element of elements)
        {
            element.innerHTML = '';
            let attribute = element.getAttribute('data-position');
            // for(let position of positions)
            // {
            //     if(position === attribute)
            //     {
            //         createElement(position, element)
            //     }
            // }
            
            for(let count = 0; count < positions.length; count++)
            {
                if(positions[count] === attribute)
                {
                    let counter = count + 1
                    let convertedCounter = String(counter);
                    // console.log("The player's number is ", convertedCounter);
                    
                    createElement(positions[count],element,convertedCounter);
                    
                }
            }
            // attributesArray.push(attribute);
        }
        // console.log('All attributes:', attributesArray);
    }

    function createElement(index, list, number){
        const filterPlayer = editedPlayersArray.filter(user=> user.player == number)
        const imageContainer = document.createElement('div');
        imageContainer.className = 'image-container';
        const jersey = document.createElement('div');
        jersey.className = 'image';
        const playerPosition = document.createElement('div');
        playerPosition.className = 'position';
        playerPosition.textContent = index;
        const playerNumber = document.createElement('div');
        playerNumber.className = 'number';
        playerNumber.textContent = number;
        const inputElement = document.createElement('input');
        inputElement.addEventListener("input", ()=>{saveEdit(number,inputElement.value )})
        if (filterPlayer.length > 0) {
            inputElement.value = filterPlayer[0].value;
        }
        else{
            inputElement.value = 'Click to edit';
        }
        inputElement.type = 'text';
        inputElement.id = number;
        // console.log("Each input's id:", inputElement.id);
        

        jersey.appendChild(playerPosition);
        jersey.appendChild(playerNumber);
        imageContainer.appendChild(jersey);
        imageContainer.appendChild(inputElement);

        list.appendChild(imageContainer)
    }

    const saveEdit = (number, value) =>{
        console.log(number, value);
        const filterPlayer = editedPlayersArray.filter(user=> user.player != number)
        console.log(filterPlayer);
        filterPlayer.push({
            player: number ,
            value : value
        })
        editedPlayersArray = filterPlayer
        console.log(editedPlayersArray);
        
        
    }
    
    



