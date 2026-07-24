// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract LostAndFound {

    struct Item {
        uint256 id;
        string itemName;
        string description;
        string location;
        address owner;
        bool isFound;
    }

    uint256 public itemCount;

    mapping(uint256 => Item) public items;

    function reportLostItem(
        string memory _itemName,
        string memory _description,
        string memory _location
    ) public {

        itemCount++;

        items[itemCount] = Item(
            itemCount,
            _itemName,
            _description,
            _location,
            msg.sender,
            false
        );
    }

    function markItemAsFound(uint256 _id) public {

        require(
            items[_id].owner == msg.sender,
            "Only owner can update."
        );

        items[_id].isFound = true;
    }

    function getItem(uint256 _id)
        public
        view
        returns (
            uint256,
            string memory,
            string memory,
            string memory,
            address,
            bool
        )
    {
        Item memory item = items[_id];

        return (
            item.id,
            item.itemName,
            item.description,
            item.location,
            item.owner,
            item.isFound
        );
    }
}