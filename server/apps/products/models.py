from django.db import models

# Create your models here.


class Category(models.Model):
    category_name = models.CharField(max_length=100)

    def __str__(self):
        return self.category_name


class Product(models.Model):
    product_name = models.CharField(max_length=100)
    product_desc = models.TextField(max_length=500, blank=True)
    price = models.PositiveIntegerField()
    seller = models.ForeignKey(
        'users.Account', on_delete=models.CASCADE, related_name='products')
    category = models.ForeignKey(
        Category, on_delete=models.CASCADE, related_name='products')
    product_picture = models.URLField(
        default='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2J_ra8gjLMEvvMuN5Zbp73pN5zSzVDsIi7Q&s', blank=True)

    def __str__(self):
        return self.product_name
